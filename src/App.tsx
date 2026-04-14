import { useEffect, Suspense, useState, lazy } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import './styles/App.css'
import Header from './components/Header'
import AppFooter from './components/layout/AppFooter'
import AppRoutes from './routes'
const CartDrawer = lazy(() => import('./components/layout/CartDrawer'))
import { useAuth } from './context/AuthContext'
import { useCart } from './context/CartContext'
import type { Product } from './features/products/productsApi'
import { useCheckoutFlow } from './hooks/useCheckoutFlow'
import { useAppDispatch, useAppSelector } from './store/hooks'
import { getErrorMessage } from './utils/getErrorMessage'
import { 
  setToast, 
  clearToast, 
  setQuery, 
  setFilterCategory, 
  setAiOnly, 
  setPriceRange, 
  setRatingMin,
  setGender,
  setSortBy,
  setSelectedProductId,
  bumpProductsRefreshToken
} from './store/uiSlice'

type ProductNavigationTarget = Pick<Product, 'id'>

export function App() {
  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useAppDispatch()
  const ui = useAppSelector(state => state.ui)
  const [isCartOpen, setIsCartOpen] = useState(false)
  
  const { isAuthenticated, logout, userRole } = useAuth()
  const { cart, addToCart, updateCartItem, removeFromCart } = useCart()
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
      'Concierge': '/support',
      'Guide': '/guide',
      'Application': '/guide/application',
      'Layering': '/guide/layering',
      'Care': '/guide/care',
      'Shipping': '/policies/shipping',
      'Returns': '/policies/returns',
      'Privacy': '/policies/privacy',
      'Terms': '/policies/terms'
    }
    
    const path = routeMap[item]
    if (path) {
      if (item === 'Fragrances' || item === 'Shop') {
        dispatch(setFilterCategory('All'))
      }
      navigate(path)
    } else {
      // Assume it's a dynamic category
      dispatch(setFilterCategory(item))
      navigate('/collection')
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleAction = (message: string) => {
    dispatch(setToast({ message }))
  }

  const handleViewProduct = (product: ProductNavigationTarget) => {
    dispatch(setSelectedProductId(product.id))
    navigate(`/product/${product.id}`)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleAddToCart = async (product: Product, quantity: number = 1) => {
    if (!isAuthenticated) {
      navigate('/account')
      dispatch(setToast({ message: 'Please sign in to add items to cart', type: 'error' }))
      return
    }
    try {
      await addToCart(product.id, product.size || 'Standard', quantity)
      dispatch(setToast({ message: `Added ${product.name} to cart` }))
      setIsCartOpen(true)
    } catch (error: unknown) {
      dispatch(setToast({ message: getErrorMessage(error, 'Failed to add to cart'), type: 'error' }))
    }
  }

  return (
    <div className="page">
      <Header
        cartCount={cart?.totalItem || 0}
        onCart={() => setIsCartOpen(true)}
        onNav={handleNav}
        searchQuery={ui.query}
        onSearchChange={(v) => dispatch(setQuery(v))}
        onSearchSubmit={() => navigate('/collection')}
        onSearchFocus={() => location.pathname !== '/collection' && navigate('/collection')}
        isAuthenticated={isAuthenticated}
        onLogout={() => {
          logout()
          dispatch(setToast({ message: 'Logged out' }))
          navigate('/')
        }}
      />

      <main className="content">
        <Suspense fallback={
          <div style={{ height: '50vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Cinzel, serif', fontSize: '1.2rem', letterSpacing: '2px' }}>
            ARTISCENTIA ATELIER...
          </div>
        }>
          <AppRoutes
            ui={ui}
            isAuthenticated={isAuthenticated}
            userRole={userRole || ''}
            cart={cart}
            
            onNav={handleNav}
            onAction={handleAction}
            onViewProduct={handleViewProduct}
            onAddToCart={handleAddToCart}
            onQtyChange={updateCartItem}
            onRemoveFromCart={removeFromCart}
            onCheckout={() => navigate('/checkout')}
            onBackToShop={() => navigate('/collection')}
            onBackToCart={() => navigate('/cart')}
            onFilterCategoryChange={(v) => dispatch(setFilterCategory(v))}
            onPriceRangeChange={(range) => dispatch(setPriceRange(range))}
            onAiOnlyChange={(v) => dispatch(setAiOnly(v))}
            onMinPriceChange={(v) => dispatch(setPriceRange([v, ui.priceRange?.[1] || 1000]))}
            onMaxPriceChange={(v) => dispatch(setPriceRange([ui.priceRange?.[0] || 0, v]))}
            onRatingChange={(v) => dispatch(setRatingMin(v))}
            onGenderChange={(v) => dispatch(setGender(v))}
            onSortByChange={(v) => dispatch(setSortBy(v))}
            onResetFilters={() => {
              dispatch(setFilterCategory('All'))
              dispatch(setQuery(''))
              dispatch(setAiOnly(false))
              dispatch(setPriceRange(null))
              dispatch(setRatingMin(0))
              dispatch(setGender('unisex'))
              dispatch(setSortBy('popularity'))
            }}
            onProductsChanged={() => dispatch(bumpProductsRefreshToken())}
            onToast={(message) => dispatch(setToast({ message }))}
          />
        </Suspense>
      </main>

      <AppFooter onNav={handleNav} onAction={handleAction} />
      
      <Suspense fallback={null}>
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
      </Suspense>

      {ui.toast && <div className={`toast ${ui.toastType === 'error' ? 'error' : ''}`}>{ui.toast}</div>}
    </div>
  )
}
