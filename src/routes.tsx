import React, { type FormEvent, Suspense, lazy } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import ErrorBoundary from './components/ErrorBoundary'
import type { Product } from './features/products/productsApi'
import type { CartResponse } from './types/backend'
import type { MfaSetupStatus } from './hooks/useMfaSetup'
import type { WishlistItem } from './hooks/useWishlist'

// Lazy loaded pages for resource optimization
const HomePage = lazy(() => import('./pages/HomePage'))
const ShopPage = lazy(() => import('./pages/ShopPage'))
const CartPage = lazy(() => import('./pages/CartPage'))
const ProductPage = lazy(() => import('./pages/ProductPage'))
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'))
const AuthPage = lazy(() => import('./pages/AuthPage'))
const AccountPage = lazy(() => import('./pages/AccountPage'))
const SupportPage = lazy(() => import('./pages/SupportPage'))
const JournalPage = lazy(() => import('./pages/JournalPage'))
const MaisonPage = lazy(() => import('./pages/MaisonPage'))
const WishlistPage = lazy(() => import('./pages/WishlistPage'))
const GuidePage = lazy(() => import('./pages/GuidePage'))
const PoliciesPage = lazy(() => import('./pages/PoliciesPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))
const AdminDashboard = lazy(() => import('./features/admin/AdminDashboard'))
const SellerDashboard = lazy(() => import('./features/seller/SellerDashboard'))

// Loading component for Suspense
const PageLoading = () => (
  <div style={{ height: '50vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Cinzel, serif' }}>
    <div className="animate__animated animate__fadeIn">Entering Atelier...</div>
  </div>
)

interface PriceTier {
  id: string
  label: string
  description: string
  min: number
  max: number
}

interface AuthProps {
  authMode: 'login' | 'signup'
  authStep: 'email' | 'otp'
  loginMethod: 'password' | 'otp'
  loginStep: 'email' | 'otp'
  mfaRequired: boolean
  mfaCode: string
  resetStep: 'email' | 'otp'
  isResetting: boolean
  authEmail: string
  authPassword: string
  authOtp: string
  loginOtp: string
  resetPassword: string
  resetOtp: string
  fullName: string
  authRole: 'ROLE_CUSTOMER' | 'ROLE_SELLER' | 'ROLE_ADMIN'
  sellerSignup: any
  onSelectLoginMode: () => void
  onSelectSignupMode: () => void
  onAuthEmailChange: (value: string) => void
  onAuthPasswordChange: (value: string) => void
  onAuthOtpChange: (value: string) => void
  onLoginOtpChange: (value: string) => void
  onMfaCodeChange: (value: string) => void
  onLoginMethodChange: (method: 'password' | 'otp') => void
  onLoginStepChange: (step: 'email' | 'otp') => void
  onResetPasswordChange: (value: string) => void
  onResetOtpChange: (value: string) => void
  onFullNameChange: (value: string) => void
  onStepChange: (step: 'email' | 'otp') => void
  onResetStepChange: (step: 'email' | 'otp') => void
  onSellerSignupChange: (field: string, value: string) => void
  onSendOtp: (event: FormEvent<HTMLFormElement>) => void
  onSendLoginOtp: (event: FormEvent<HTMLFormElement>) => void
  onSendResetOtp: (event: FormEvent<HTMLFormElement>) => void
  onResetPassword: (event: FormEvent<HTMLFormElement>) => void
  onStartReset: () => void
  onCancelMfa: () => void
  onCancelReset: () => void
  onLogin: (event: FormEvent<HTMLFormElement>) => void
  onVerifyMfa: (event: FormEvent<HTMLFormElement>) => void
  onSignup: (event: FormEvent<HTMLFormElement>) => void
  onSellerSignup: (event: FormEvent<HTMLFormElement>) => void
  onLogout: () => void
  setCheckoutAddress: (value: any) => void
  filterCategory: string
}

interface MfaSetupProps {
  mfaCode: string
  mfaStatus: MfaSetupStatus
  mfaSecret: string | null
  mfaQrCode: string | null
  mfaMessage: string | null
  mfaError: string | null
  onMfaCodeChange: (value: string) => void
  onGenerateMfa: (event: FormEvent<HTMLFormElement>) => void
  onVerifyMfa: (event: FormEvent<HTMLFormElement>) => void
  onResetMfa: () => void
}

interface AppRoutesProps {
  featured: Product[]
  products: Product[]
  filteredProducts: Product[]
  categories: string[]
  priceTiers: PriceTier[]
  activePriceTierId: string | null
  minPrice: number
  maxPriceValue: number
  maxPriceLimit: number
  ratingMin: number
  aiOnly: boolean
  isAuthenticated: boolean
  isAdmin: boolean
  userRole: string
  fullName: string
  authEmail: string
  cart: CartResponse | null
  cartSubtotal: number
  shippingCost: number
  cartTotal: number
  selectedProduct: Product | null
  relatedProducts: Product[]
  selectedSellingPrice: number
  selectedMrpPrice: number
  selectedHasDiscount: boolean
  selectedStockLabel: string
  checkoutAddress: any
  couponCode: string
  appliedDiscount: number | null
  isApplyingCoupon: boolean

  // Handlers
  onNav: (item: string) => void
  onAction: (message: string) => void
  onViewProduct: (product: Product) => void
  onAddToCart: (product: Product, quantity: number) => void
  onQtyChange: (itemId: number, newQty: number) => void
  onRemoveFromCart: (itemId: number) => void
  onCheckout: () => void
  onPlaceOrder: (event: FormEvent<HTMLFormElement>) => void
  onBackToShop: () => void
  onBackToCart: () => void
  onFilterCategoryChange: (value: string) => void
  onPriceTierSelect: (tierId: string) => void
  onAiOnlyChange: (value: boolean) => void
  onMinPriceChange: (value: number) => void
  onMaxPriceChange: (value: number) => void
  onRatingChange: (value: number) => void
  onResetFilters: () => void
  onProductsChanged: () => void
  onToast: (message: string) => void
  onCouponCodeChange: (v: string) => void
  onApplyCoupon: () => void
  
  // Pagination
  page: number
  totalPages: number
  onPageChange: (page: number) => void
  
  // Wishlist
  wishlistItems: WishlistItem[]
  wishlistLoading: boolean
  onWishlistRemove: (id: number) => void
  onWishlistAddToCart: (name: string, id: number) => void
  wishlistPage: number
  wishlistTotalPages: number
  onWishlistPageChange: (page: number) => void
  isInWishlist: (id: number) => boolean
  onWishlistToggle: (id: number) => void

  // Auth Props
  authProps: AuthProps
  mfaSetupProps: MfaSetupProps
}

const AppRoutes: React.FC<AppRoutesProps> = (props) => {
  return (
    <Routes>
      <Route path="/" element={<HomePage onNav={props.onNav} onAction={props.onAction} />} />
      <Route path="/home" element={<Navigate to="/" replace />} />
      <Route path="/craft" element={<Navigate to="/" replace />} />
      
      <Route path="/collection" element={
        <ShopPage
          categories={props.categories}
          filterCategory={props.authProps.filterCategory}
          onFilterCategoryChange={props.onFilterCategoryChange}
          priceTiers={props.priceTiers}
          activePriceTierId={props.activePriceTierId}
          onPriceTierSelect={props.onPriceTierSelect}
          aiOnly={props.aiOnly}
          onAiOnlyChange={props.onAiOnlyChange}
          minPrice={props.minPrice}
          maxPriceValue={props.maxPriceValue}
          maxPriceLimit={props.maxPriceLimit}
          onMinPriceChange={props.onMinPriceChange}
          onMaxPriceChange={props.onMaxPriceChange}
          ratingMin={props.ratingMin}
          onRatingChange={props.onRatingChange}
          products={props.filteredProducts}
          onViewProduct={props.onViewProduct}
          onResetFilters={props.onResetFilters}
          page={props.page}
          totalPages={props.totalPages}
          onPageChange={props.onPageChange}
          isInWishlist={props.isInWishlist}
          onWishlistToggle={props.onWishlistToggle}
        />
      } />
      
      <Route path="/cart" element={
        <CartPage
          cart={props.cart}
          cartSubtotal={props.cartSubtotal}
          shippingCost={props.shippingCost}
          cartTotal={props.cartTotal}
          onBackToShop={props.onBackToShop}
          onCheckout={props.onCheckout}
          onQtyChange={props.onQtyChange}
          onRemove={props.onRemoveFromCart}
        />
      } />
      
      <Route path="/wishlist" element={
        <WishlistPage
          items={props.wishlistItems}
          loading={props.wishlistLoading}
          onRemove={props.onWishlistRemove}
          onViewProduct={(id) => {
            const prod = props.products.find(p => p.id === id)
            if (prod) props.onViewProduct(prod)
          }}
          onBackToShop={props.onBackToShop}
          onAddToCart={props.onWishlistAddToCart}
          page={props.wishlistPage}
          totalPages={props.wishlistTotalPages}
          onPageChange={props.onWishlistPageChange}
        />
      } />
      
      <Route path="/product/:id" element={
        props.selectedProduct ? (
          <ProductPage
            key={props.selectedProduct.id}
            product={props.selectedProduct}
            relatedProducts={props.relatedProducts}
            sellingPrice={props.selectedSellingPrice}
            mrpPrice={props.selectedMrpPrice}
            hasDiscount={props.selectedHasDiscount}
            stockLabel={props.selectedStockLabel}
            onAction={props.onAction}
            onAddToCart={props.onAddToCart}
            onBackToShop={props.onBackToShop}
            onGoToCart={() => props.onNav('Cart')}
            onViewProduct={props.onViewProduct}
            isInWishlist={props.isInWishlist(props.selectedProduct.id)}
            onWishlistToggle={props.onWishlistToggle}
            isAuthenticated={props.isAuthenticated}
          />
        ) : <Navigate to="/collection" replace />
      } />
      
      <Route path="/checkout" element={
        props.cart && props.cart.cartItems.length > 0 ? (
          <CheckoutPage
            checkoutAddress={props.checkoutAddress as any}
            onCheckoutAddressChange={props.authProps.setCheckoutAddress}
            cartSubtotal={props.cartSubtotal}
            shippingCost={props.shippingCost}
            cartTotal={props.cartTotal - (props.appliedDiscount || 0)}
            cart={props.cart}
            onBackToCart={props.onBackToCart}
            onPlaceOrder={props.onPlaceOrder}
            onAction={props.onAction}
            couponCode={props.couponCode}
            appliedDiscount={props.appliedDiscount}
            isApplyingCoupon={props.isApplyingCoupon}
            onCouponCodeChange={props.onCouponCodeChange}
            onApplyCoupon={props.onApplyCoupon}
          />
        ) : <Navigate to="/cart" replace />
      } />
      
      <Route path="/account" element={
        props.isAuthenticated ? (
          <AccountPage
            userRole={props.userRole}
            {...props.mfaSetupProps}
            onLogout={props.authProps.onLogout}
          />
        ) : (
          <AuthPage {...props.authProps} />
        )
      } />
      
      <Route path="/maison" element={<MaisonPage onShop={props.onBackToShop} onSupport={() => props.onNav('Support')} />} />
      <Route path="/about" element={<Navigate to="/maison" replace />} />
      
      <Route path="/guide" element={<GuidePage onShop={props.onBackToShop} onSupport={() => props.onNav('Support')} />} />
      <Route path="/guide/:topic" element={<GuidePage onShop={props.onBackToShop} onSupport={() => props.onNav('Support')} />} />
      
      <Route path="/support" element={<SupportPage onNav={props.onNav} onAction={props.onAction} isAuthenticated={props.isAuthenticated} onOpenAccount={() => props.onNav('Auth')} />} />
      <Route path="/support/:section" element={<SupportPage onNav={props.onNav} onAction={props.onAction} isAuthenticated={props.isAuthenticated} onOpenAccount={() => props.onNav('Auth')} />} />
      <Route path="/contact" element={<Navigate to="/support" replace />} />
      
      <Route path="/journal" element={<JournalPage onExploreCollection={props.onBackToShop} />} />
      
      <Route path="/policies" element={<PoliciesPage onSupport={() => props.onNav('Support')} />} />
      <Route path="/policies/:tab" element={<PoliciesPage onSupport={() => props.onNav('Support')} />} />
      
      <Route path="/admin" element={
        props.isAdmin ? (
          <AdminDashboard
            isAdmin={props.isAdmin}
            onToast={props.onAction}
            onNavigate={(page) => props.onNav(String(page))}
            onProductsChanged={props.onProductsChanged}
          />
        ) : <Navigate to="/admin-login" replace />
      } />
      <Route path="/admin/:tab" element={
        props.isAdmin ? (
          <AdminDashboard
            isAdmin={props.isAdmin}
            onToast={props.onAction}
            onNavigate={(page) => props.onNav(String(page))}
            onProductsChanged={props.onProductsChanged}
          />
        ) : <Navigate to="/admin-login" replace />
      } />
      
      <Route path="/admin-login" element={<AuthPage {...props.authProps} hideSignup />} />
      
      <Route path="/seller" element={
        <ErrorBoundary>
          <SellerDashboard
            onToast={props.onAction}
            onProductsChanged={props.onProductsChanged}
          />
        </ErrorBoundary>
      } />
      <Route path="/seller/:tab" element={
        <ErrorBoundary>
          <SellerDashboard
            onToast={props.onAction}
            onProductsChanged={props.onProductsChanged}
          />
        </ErrorBoundary>
      } />
      <Route path="/seller-login" element={<AuthPage {...props.authProps} hideSignup />} />
      
      <Route path="/404" element={<NotFoundPage onHome={() => props.onNav('Home')} onShop={props.onBackToShop} />} />
      <Route path="*" element={<NotFoundPage onHome={() => props.onNav('Home')} onShop={props.onBackToShop} />} />
    </Routes>
  )
}

export default AppRoutes
