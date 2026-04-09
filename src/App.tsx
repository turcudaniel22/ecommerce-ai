import { useEffect, useMemo, Suspense, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import './styles/App.css'
import Header from './components/Header'
import AppFooter from './components/layout/AppFooter'
import AppRoutes from './routes'
import CartDrawer from './components/layout/CartDrawer'
import { useAuthFlow } from './hooks/useAuthFlow'
import { useCart } from './context/CartContext'
import { useProductsView } from './hooks/useProductsView'
import { useWishlist } from './hooks/useWishlist'
import { useMfaSetup } from './hooks/useMfaSetup'
import { useCheckoutFlow } from './hooks/useCheckoutFlow'
import { useAppDispatch, useAppSelector } from './store/hooks'
import { 
  setToast, 
  clearToast, 
  setQuery, 
  setFilterCategory, 
  setAiOnly, 
  setPriceRange, 
  setRatingMin,
  setSelectedProductId,
  bumpProductsRefreshToken
} from './store/uiSlice'

export function App() {
  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useAppDispatch()
  const ui = useAppSelector(state => state.ui)
  const [isCartOpen, setIsCartOpen] = useState(false)
  
  const productsViewPriceRange = useMemo<[number, number]>(() => ui.priceRange || [0, 1000], [ui.priceRange])

  const authFlow = useAuthFlow()
  const { cart, addToCart, updateCartItem, removeFromCart } = useCart()
  const productsView = useProductsView({
    filterCategory: ui.filterCategory,
    query: ui.query,
    aiOnly: ui.aiOnly,
    priceRange: productsViewPriceRange,
    ratingMin: ui.ratingMin,
    selectedProductId: ui.selectedProductId,
    refreshToken: ui.productsRefreshToken
  })
  const wishlist = useWishlist()
  const mfaSetup = useMfaSetup()
  const checkout = useCheckoutFlow()

  useEffect(() => {
    if (!ui.toast) return
    const id = setTimeout(() => dispatch(clearToast()), 2600)
    return () => clearTimeout(id)
  }, [ui.toast, dispatch])

  const handleNav = (item: string) => {
    const routeMap: Record<string, string> = {
      'Home': '/',
      'Shop': '/collection',
      'Fragrances': '/collection',
      'Cart': '/cart',
      'Auth': '/account',
      'Admin': '/admin',
      'Maison': '/maison',
      'Journal': '/journal',
      'Support': '/support',
      'Concierge': '/support'
    }
    const path = routeMap[item] || '/'
    navigate(path)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleAction = (message: string) => {
    dispatch(setToast({ message }))
  }

  const handleViewProduct = (product: any) => {
    dispatch(setSelectedProductId(product.id))
    navigate(`/product/${product.id}`)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleAddToCart = async (product: any, quantity: number = 1) => {
    if (!authFlow.isAuthenticated) {
      navigate('/account')
      dispatch(setToast({ message: 'Please sign in to add items to cart', type: 'error' }))
      return
    }
    try {
      await addToCart(product.id, product.size || "Standard", quantity)
      dispatch(setToast({ message: `Added ${product.name || product.title} to cart` }))
      setIsCartOpen(true)
    } catch (error: any) {
      dispatch(setToast({ message: error.message || 'Failed to add to cart', type: 'error' }))
    }
  }

  return (
    <div className="page">
      {/* Header is outside main content to remain fixed */}
      <Header
        cartCount={cart?.totalItem || 0}
        onCart={() => setIsCartOpen(true)}
        onNav={handleNav}
        searchQuery={ui.query}
        onSearchChange={(v) => dispatch(setQuery(v))}
        onSearchSubmit={() => navigate('/collection')}
        onSearchFocus={() => location.pathname !== '/collection' && navigate('/collection')}
        isAuthenticated={authFlow.isAuthenticated}
        onLogout={authFlow.handleLogout}
      />

      <main className="content">
        <Suspense fallback={
          <div style={{ height: '50vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Cinzel, serif', fontSize: '1.2rem', letterSpacing: '2px' }}>
            SCENTIA ATELIER...
          </div>
        }>
          <AppRoutes
            featured={productsView.featured ? [productsView.featured] : []}
            products={productsView.products}
            filteredProducts={productsView.filteredProducts}
            categories={productsView.categories}
            priceTiers={productsView.priceTiers}
            activePriceTierId={productsView.activePriceTierId}
            minPrice={productsView.minPrice}
            maxPriceValue={productsView.maxPriceValue}
            maxPriceLimit={productsView.maxPrice}
            ratingMin={ui.ratingMin}
            aiOnly={ui.aiOnly}
            isAuthenticated={authFlow.isAuthenticated}
            isAdmin={authFlow.isAdmin}
            userRole={authFlow.userRole || ''}
            fullName={authFlow.fullName}
            authEmail={authFlow.authEmail}
            cart={cart}
            cartSubtotal={cart?.totalSellingPrice || 0}
            shippingCost={cart?.shippingCost || 0}
            cartTotal={cart?.totalPrice || 0}
            selectedProduct={productsView.selectedProduct}
            relatedProducts={[]}
            selectedSellingPrice={productsView.selectedSellingPrice}
            selectedMrpPrice={productsView.selectedMrpPrice}
            selectedHasDiscount={productsView.selectedHasDiscount}
            selectedStockLabel={productsView.selectedStockLabel}
            checkoutAddress={checkout.checkoutAddress as any}
            couponCode={checkout.couponCode}
            appliedDiscount={checkout.appliedDiscount}
            isApplyingCoupon={checkout.isApplyingCoupon}
            onCouponCodeChange={checkout.setCouponCode}
            onApplyCoupon={() => checkout.handleApplyCoupon(cart?.totalSellingPrice || 0)}
            
            onNav={handleNav}
            onAction={handleAction}
            onViewProduct={handleViewProduct}
            onAddToCart={handleAddToCart}
            onQtyChange={updateCartItem}
            onRemoveFromCart={removeFromCart}
            onCheckout={() => navigate('/checkout')}
            onPlaceOrder={checkout.handlePlaceOrder}
            onBackToShop={() => navigate('/collection')}
            onBackToCart={() => navigate('/cart')}
            onFilterCategoryChange={(v) => dispatch(setFilterCategory(v))}
            onPriceTierSelect={(id) => {
              const tier = productsView.priceTiers.find(t => t.id === id)
              if (tier) dispatch(setPriceRange([tier.min, tier.max]))
              else dispatch(setPriceRange(null))
            }}
            onAiOnlyChange={(v) => dispatch(setAiOnly(v))}
            onMinPriceChange={(v) => dispatch(setPriceRange([v, ui.priceRange?.[1] || productsView.maxPrice]))}
            onMaxPriceChange={(v) => dispatch(setPriceRange([ui.priceRange?.[0] || 0, v]))}
            onRatingChange={(v) => dispatch(setRatingMin(v))}
            onResetFilters={() => {
              dispatch(setFilterCategory('All'))
              dispatch(setQuery(''))
              dispatch(setAiOnly(false))
              dispatch(setPriceRange(null))
              dispatch(setRatingMin(0))
            }}
            onProductsChanged={() => dispatch(bumpProductsRefreshToken())}
            onToast={(message) => dispatch(setToast({ message }))}
            
            page={productsView.page}
            totalPages={productsView.totalPages}
            onPageChange={productsView.onPageChange}
            
            wishlistItems={wishlist.items}
            wishlistLoading={wishlist.loading}
            onWishlistRemove={wishlist.removeFromWishlist}
            onWishlistAddToCart={handleAddToCart}
            wishlistPage={wishlist.page}
            wishlistTotalPages={wishlist.totalPages}
            onWishlistPageChange={wishlist.setPage}
            isInWishlist={wishlist.isInWishlist}
            onWishlistToggle={wishlist.toggleWishlist}

            authProps={{
              authMode: authFlow.authMode,
              authStep: authFlow.authStep,
              loginMethod: authFlow.loginMethod,
              loginStep: authFlow.loginStep,
              mfaRequired: authFlow.mfaRequired,
              mfaCode: authFlow.mfaCode,
              resetStep: authFlow.resetStep,
              isResetting: authFlow.isResetting,
              authEmail: authFlow.authEmail,
              authPassword: authFlow.authPassword,
              authOtp: authFlow.authOtp,
              loginOtp: authFlow.loginOtp,
              resetPassword: authFlow.resetPassword,
              resetOtp: authFlow.resetOtp,
              fullName: authFlow.fullName,
              authRole: authFlow.authRole,
              sellerSignup: authFlow.sellerSignup,
              onSelectLoginMode: authFlow.selectLoginMode,
              onSelectSignupMode: authFlow.selectSignupMode,
              onAuthEmailChange: authFlow.setAuthEmail,
              onAuthPasswordChange: authFlow.setAuthPassword,
              onAuthOtpChange: authFlow.setAuthOtp,
              onLoginOtpChange: authFlow.setLoginOtp,
              onMfaCodeChange: authFlow.setMfaCode,
              onLoginMethodChange: authFlow.handleLoginMethodChange,
              onLoginStepChange: authFlow.setLoginStep,
              onResetPasswordChange: authFlow.setResetPassword,
              onResetOtpChange: authFlow.setResetOtp,
              onFullNameChange: authFlow.setFullName,
              onStepChange: authFlow.setAuthStep,
              onResetStepChange: authFlow.setResetStep,
              onSellerSignupChange: (f, v) => authFlow.setSellerSignup(prev => ({ ...prev, [f]: v })),
              onSendOtp: authFlow.handleSendOtp,
              onSendLoginOtp: authFlow.handleSendLoginOtp,
              onSendResetOtp: authFlow.handleSendResetOtp,
              onResetPassword: authFlow.handleResetPassword,
              onStartReset: authFlow.handleStartReset,
              onCancelMfa: authFlow.handleCancelMfa,
              onCancelReset: authFlow.handleCancelReset,
              onLogin: authFlow.handleLogin,
              onVerifyMfa: authFlow.handleVerifyMfa,
              onSignup: authFlow.handleSignup,
              onSellerSignup: authFlow.handleSellerSignup,
              setCheckoutAddress: checkout.setCheckoutAddress,
              filterCategory: ui.filterCategory
            }}
            mfaSetupProps={{
              mfaCode: mfaSetup.code,
              mfaStatus: mfaSetup.status,
              mfaSecret: mfaSetup.setup.secret,
              mfaQrCode: mfaSetup.setup.qrCode,
              mfaMessage: mfaSetup.setup.message,
              mfaError: mfaSetup.setup.error,
              onMfaCodeChange: mfaSetup.setCode,
              onGenerateMfa: mfaSetup.handleGenerate,
              onVerifyMfa: mfaSetup.handleVerify,
              onResetMfa: mfaSetup.resetSetup
            }}
          />
        </Suspense>
      </main>

      <AppFooter onNav={handleNav} onAction={handleAction} />
      
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onQtyChange={updateCartItem}
        onRemove={removeFromCart}
        onCheckout={() => {
          setIsCartOpen(false)
          navigate('/checkout')
        }}
        onViewProduct={(p) => {
          setIsCartOpen(false)
          handleViewProduct(p)
        }}
        couponCode={checkout.couponCode}
        onCouponCodeChange={checkout.setCouponCode}
        onApplyCoupon={() => checkout.handleApplyCoupon(cart?.totalSellingPrice || 0)}
        isApplyingCoupon={checkout.isApplyingCoupon}
        appliedDiscount={checkout.appliedDiscount}
      />

      {ui.toast && <div className={`toast ${ui.toastType === 'error' ? 'error' : ''}`}>{ui.toast}</div>}
    </div>
  )
}
