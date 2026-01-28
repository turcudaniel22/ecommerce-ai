import { useEffect, useMemo, useState } from 'react'
import '../styles/App.css'
import Header from '../components/Header'
import AdminDashboard from '../features/admin/AdminDashboard'
import { backgroundStill, backgroundVideo, fetchProducts } from '../features/products/productsApi'
import type { Product } from '../features/products/productsApi'
import { api } from '../services/api'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { useFetchState } from '../hooks/useFetchState'
import AppBackground from './layout/AppBackground'
import AppFooter from './layout/AppFooter'
import HomePage from './pages/HomePage'
import ShopPage from './pages/ShopPage'
import CartPage from './pages/CartPage'
import ProductPage from './pages/ProductPage'
import CheckoutPage from './pages/CheckoutPage'
import AuthPage from './pages/AuthPage'

function App() {
  const { isAuthenticated, login, logout, userRole } = useAuth();
  const { cart, addToCart, updateCartItem, removeFromCart } = useCart();
  const isAdmin = userRole?.includes('ADMIN') ?? false;
  
  const { state: productsState, setLoading: setProductsLoading, setSuccess: setProductsSuccess, setError: setProductsError } =
    useFetchState<Product[]>([])
  
  // Auth states
  const [authEmail, setAuthEmail] = useState('')
  const [authOtp, setAuthOtp] = useState('')
  const [authStep, setAuthStep] = useState<'email' | 'otp'>('email')
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login')
  const [fullName, setFullName] = useState('')
  const [signupPassword, setSignupPassword] = useState('')
  const [authRole, setAuthRole] = useState<'ROLE_CUSTOMER' | 'ROLE_SELLER'>('ROLE_CUSTOMER')

  // Checkout states
  const [checkoutAddress, setCheckoutAddress] = useState({
      fullName: '',
      email: '',
      address: '',
      city: '',
      state: '',
      zip: '',
      phoneNumber: ''
  })


  function getErrorMessage(error: unknown, fallback: string) {
    if (typeof error === 'string') return error
    if (error && typeof error === 'object') {
      const maybe = error as { message?: unknown; response?: { data?: unknown } }
      const responseData = maybe.response?.data
      if (typeof responseData === 'string') return responseData
      if (responseData && typeof responseData === 'object' && 'message' in responseData) {
        const message = (responseData as { message?: unknown }).message
        if (typeof message === 'string') return message
      }
      if (typeof maybe.message === 'string') return maybe.message
    }
    return fallback
  }
  useEffect(() => {
    let isActive = true
    const loadProducts = async () => {
      setProductsLoading()
      try {
        const data = await fetchProducts()
        if (!isActive) return
        setProductsSuccess(data)
      } catch (error: unknown) {
        if (!isActive) return
        setProductsError(getErrorMessage(error, 'Failed to load products'))
      }
    }
    loadProducts()
    return () => {
      isActive = false
    }
  }, [setProductsLoading, setProductsSuccess, setProductsError])

  const products = productsState.data
  const loading = productsState.status === 'loading' || productsState.status === 'idle'

  const featured = products.length > 0 ? products[0] : null
  const [toast, setToast] = useState<string | null>(null)
  const [filterCategory, setFilterCategory] = useState<string>('All')
  const [query, setQuery] = useState('')
  const [aiOnly, setAiOnly] = useState(false)
  
  const maxPrice = useMemo(() => {
    if (products.length === 0) return 1000
    return Math.max(...products.map((p) => p.priceValue))
  }, [products])
  
  const [priceRange, setPriceRange] = useState<[number, number] | null>(null)
  const effectivePriceRange = useMemo<[number, number]>(
    () => priceRange ?? [0, maxPrice],
    [priceRange, maxPrice]
  )
  const [minPrice, maxPriceValue] = effectivePriceRange
  const [ratingMin, setRatingMin] = useState(0)
  const [currentPage, setCurrentPage] = useState<'home' | 'shop' | 'cart' | 'checkout' | 'auth' | 'product' | 'admin'>(
    'home'
  )
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const selectedSellingPrice = selectedProduct?.sellingPrice ?? selectedProduct?.priceValue ?? 0
  const selectedMrpPrice = selectedProduct?.mrpPrice ?? selectedSellingPrice
  const selectedHasDiscount = selectedMrpPrice > selectedSellingPrice
  const selectedStockLabel =
    typeof selectedProduct?.quantity === 'number'
      ? selectedProduct.quantity > 0
        ? `${selectedProduct.quantity} in stock`
        : 'Out of stock'
      : 'Stock unknown'

  const categories = useMemo(() => ['All', ...Array.from(new Set(products.map((p) => p.category)))], [products])

  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(id)
  }, [toast])

  const filteredProducts = useMemo(
    () =>
      products.filter((product) => {
        const matchesCategory = filterCategory === 'All' || product.category === filterCategory
        const q = query.toLowerCase()
        const matchesQuery =
          product.name.toLowerCase().includes(q) ||
          product.description.toLowerCase().includes(q) ||
          product.category.toLowerCase().includes(q)
        const matchesAi = !aiOnly || (product.badge && product.badge.toLowerCase().includes('ai'))
        const matchesPrice = product.priceValue >= minPrice && product.priceValue <= maxPriceValue
        const matchesRating = product.rating >= ratingMin
        return matchesCategory && matchesQuery && matchesAi && matchesPrice && matchesRating
      }),
    [products, filterCategory, query, aiOnly, minPrice, maxPriceValue, ratingMin]
  )

  const cartCount = cart?.totalItem || 0;
  const cartSubtotal = cart?.totalSellingPrice || 0;
  const shippingCost = cart?.shippingCost || 0;
  const cartTotal = cart?.totalPrice || (cartSubtotal + shippingCost);

  function handleAction(message: string) {
    setToast(message)
  }

  async function handleAddToCart(productName: string, productId: number, size?: string) {
    if (!isAuthenticated) {
        handleNav('Auth');
        setToast('Please sign in to add items to cart');
        return;
    }
    try {
        await addToCart(productId, size || "Standard", 1);
        setToast(`Added ${productName} to cart`);
    } catch (error: unknown) {
        setToast(getErrorMessage(error, 'Failed to add to cart'));
    }
  }

  async function handleQty(itemId: number, newQty: number) {
      if (newQty <= 0) {
          await removeFromCart(itemId);
      } else {
          await updateCartItem(itemId, newQty);
      }
  }

  function handleNav(item: string) {
    if (item === 'Home') {
      setCurrentPage('home')
      window.scrollTo({ top: 0, behavior: 'smooth' })
      setToast('Returning home...')
      return
    }
    if (item === 'Shop') {
      goToShop()
      setToast('Opening shop...')
      return
    }
    if (item === 'Cart') {
      setCurrentPage('cart')
      window.scrollTo({ top: 0, behavior: 'smooth' })
      setToast('Opening cart...')
      return
    }
    if (item === 'Auth') {
      setCurrentPage('auth')
      window.scrollTo({ top: 0, behavior: 'smooth' })
      setToast('Opening account...')
      return
    }
    if (item === 'Admin') {
      setCurrentPage('admin')
      window.scrollTo({ top: 0, behavior: 'smooth' })
      setToast('Opening admin dashboard...')
      return
    }
    setCurrentPage('home')
    setToast(`Navigating to ${item}`)
  }

  function handleSearchChange(value: string) {
    setQuery(value)
  }

  function handleSearchSubmit() {
    goToShop()
    handleAction('Searching products...')
  }

  function goToShop() {
    setCurrentPage('shop')
    requestAnimationFrame(() => {
      const target = document.getElementById('shop-page-grid')
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  function viewProduct(product: Product) {
    setSelectedProduct(product)
    setCurrentPage('product')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Auth Handlers
  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await api.post('/auth/send/login-signup-otp', {
        email: authEmail,
        role: authMode === 'signup' ? 'ROLE_CUSTOMER' : authRole
      })
      setAuthStep('otp')
      setToast(`OTP sent to ${authEmail}`)
    } catch (error: unknown) {
      setToast(getErrorMessage(error, 'Failed to send OTP'))
    }
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await api.post('/auth/signing', {
        email: authEmail,
        otp: authOtp,
        role: authRole
      })
      
      const { jwt, message, role } = response.data
      login(jwt, role);
      setToast(message || 'Login successful')
      setCurrentPage('home')
    } catch (error: unknown) {
      setToast(getErrorMessage(error, 'Login failed'))
    }
  }

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await api.post('/auth/signup', {
        email: authEmail,
        fullName: fullName,
        otp: authOtp,
        password: signupPassword
      })
      
      const { jwt, message, role } = response.data
      login(jwt, role);
      setToast(message || 'Signup successful')
      setCurrentPage('home')
    } catch (error: unknown) {
      setToast(getErrorMessage(error, 'Signup failed'))
    }
  }

  const handleLogout = () => {
    logout();
    setToast('Logged out')
    setCurrentPage('home')
  }

  // Checkout Handler
  const handlePlaceOrder = async (e: React.FormEvent) => {
      e.preventDefault();
      setToast('Creating order...');
      
      try {
          // 1. Create Address
          const addressResponse = await api.post('/api/addresses/add', {
              locality: checkoutAddress.fullName, // store recipient name
              address: checkoutAddress.address,
              city: checkoutAddress.city,
              state: checkoutAddress.state,
              pinCode: checkoutAddress.zip,
              phoneNumber: checkoutAddress.phoneNumber
          });
          
          const address = addressResponse.data;

          // 2. Create Order
          const orderResponse = await api.post('/api/orders', address);
          const order = orderResponse.data;

          // 3. Create Payment Link
          const paymentResponse = await api.post(`/api/paymentorders/create-payment-link/${order.id}`);
          
          // 4. Redirect to Stripe
          if (paymentResponse.data.payment_link_url) {
              window.location.href = paymentResponse.data.payment_link_url;
          } else {
              setToast('Failed to generate payment link');
          }

      } catch (error: unknown) {
          console.error(error);
          setToast(getErrorMessage(error, 'Order creation failed. Please try again.'));
      }
  }

  if (loading) {
      return <div className="page"><div className="page-inner" style={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh'}}>Loading...</div></div>
  }

  return (
    <div className="page">
      <AppBackground backgroundStill={backgroundStill} backgroundVideo={backgroundVideo} />
      <div className="page-inner">
        <div className="nav-shell">
          <Header
            cartCount={cartCount}
            onSignIn={() => isAuthenticated ? handleLogout() : handleNav('Auth')}
            onCart={() => handleNav('Cart')}
            onNav={handleNav}
            searchQuery={query}
            onSearchChange={handleSearchChange}
            onSearchSubmit={handleSearchSubmit}
            onSearchFocus={goToShop}
            isAuthenticated={isAuthenticated}
            userRole={userRole}
          />
        </div>

        <main className="content">
          {currentPage === 'home' && (
            <HomePage
              featured={featured}
              products={products}
              onNav={handleNav}
              onAction={handleAction}
              onViewProduct={viewProduct}
            />
          )}
          {currentPage === 'shop' && (
            <ShopPage
              categories={categories}
              filterCategory={filterCategory}
              onFilterCategoryChange={setFilterCategory}
              aiOnly={aiOnly}
              onAiOnlyChange={setAiOnly}
              minPrice={minPrice}
              maxPriceValue={maxPriceValue}
              maxPriceLimit={maxPrice}
              onMinPriceChange={(value) => setPriceRange([value, maxPriceValue])}
              onMaxPriceChange={(value) => setPriceRange([minPrice, value])}
              ratingMin={ratingMin}
              onRatingChange={setRatingMin}
              products={filteredProducts}
              onAddToCart={(product) => handleAddToCart(product.name, product.id, product.size)}
              onViewProduct={viewProduct}
            />
          )}
          {currentPage === 'cart' && (
            <CartPage
              cart={cart}
              cartSubtotal={cartSubtotal}
              shippingCost={shippingCost}
              cartTotal={cartTotal}
              onBackToShop={() => setCurrentPage('shop')}
              onCheckout={() => setCurrentPage('checkout')}
              onQtyChange={handleQty}
              onRemove={removeFromCart}
            />
          )}
          {currentPage === 'product' && selectedProduct && (
            <ProductPage
              product={selectedProduct}
              sellingPrice={selectedSellingPrice}
              mrpPrice={selectedMrpPrice}
              hasDiscount={selectedHasDiscount}
              stockLabel={selectedStockLabel}
              onAction={handleAction}
              onAddToCart={(product) => handleAddToCart(product.name, product.id, product.size)}
              onBackToShop={() => setCurrentPage('shop')}
              onGoToCart={() => setCurrentPage('cart')}
            />
          )}
          {currentPage === 'checkout' && (
            <CheckoutPage
              checkoutAddress={checkoutAddress}
              onCheckoutAddressChange={setCheckoutAddress}
              cartSubtotal={cartSubtotal}
              shippingCost={shippingCost}
              cartTotal={cartTotal}
              onBackToCart={() => setCurrentPage('cart')}
              onPlaceOrder={handlePlaceOrder}
              onAction={handleAction}
            />
          )}
          {currentPage === 'auth' && (
            <AuthPage
              authMode={authMode}
              authStep={authStep}
              authEmail={authEmail}
              authOtp={authOtp}
              fullName={fullName}
              signupPassword={signupPassword}
              authRole={authRole}
              onSelectLoginMode={() => {
                setAuthMode('login')
                setAuthStep('email')
              }}
              onSelectSignupMode={() => {
                setAuthMode('signup')
                setAuthStep('email')
                setAuthRole('ROLE_CUSTOMER')
              }}
              onAuthEmailChange={setAuthEmail}
              onAuthOtpChange={setAuthOtp}
              onFullNameChange={setFullName}
              onSignupPasswordChange={setSignupPassword}
              onAuthRoleChange={setAuthRole}
              onStepChange={setAuthStep}
              onSendOtp={handleSendOtp}
              onLogin={handleLogin}
              onSignup={handleSignup}
            />
          )}
          {currentPage === 'admin' && <AdminDashboard isAdmin={isAdmin} onToast={setToast} />}
        </main>

        <AppFooter onNav={handleNav} onAction={handleAction} />
      </div>
      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}

export default App
