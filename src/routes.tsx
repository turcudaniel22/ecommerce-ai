import { lazy, useMemo } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import ErrorBoundary from './components/ErrorBoundary'
import type { Product } from './features/products/productsApi'
import type { CartResponse } from './types/backend'
import { useProductsView } from './hooks/useProductsView'
import type { UiState, PriceRange } from './store/uiSlice'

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

interface AppRoutesProps {
  ui: UiState
  isAuthenticated: boolean
  userRole: string
  cart: CartResponse | null

  // Handlers
  onNav: (item: string) => void
  onAction: (message: string) => void
  onViewProduct: (product: Product) => void
  onAddToCart: (product: Product, quantity: number) => void
  onQtyChange: (itemId: number, newQty: number) => void
  onRemoveFromCart: (itemId: number) => void
  onCheckout: () => void
  onBackToShop: () => void
  onBackToCart: () => void
  onFilterCategoryChange: (value: string) => void
  onPriceRangeChange: (range: PriceRange | null) => void
  onAiOnlyChange: (value: boolean) => void
  onRatingChange: (value: number) => void
  onMinPriceChange: (value: number) => void
  onMaxPriceChange: (value: number) => void
  onGenderChange: (value: string) => void
  onSortByChange: (value: string) => void
  onResetFilters: () => void
  onProductsChanged: () => void
  onToast: (message: string) => void
}

const AppRoutes: React.FC<AppRoutesProps> = (props) => {
  const productsViewPriceRange = useMemo<[number, number]>(() => props.ui.priceRange || [0, 1000], [props.ui.priceRange])

  const productsView = useProductsView({
    filterCategory: props.ui.filterCategory,
    query: props.ui.query,
    aiOnly: props.ui.aiOnly,
    priceRange: productsViewPriceRange,
    ratingMin: props.ui.ratingMin,
    gender: props.ui.gender,
    sortBy: props.ui.sortBy,
    selectedProductId: props.ui.selectedProductId,
    refreshToken: props.ui.productsRefreshToken
  })

  return (
    <Routes>
      <Route path="/" element={<HomePage onNav={props.onNav} />} />
      <Route path="/home" element={<Navigate to="/" replace />} />
      
      <Route path="/collection" element={
        <ShopPage
          categories={productsView.categories}
          filterCategory={props.ui.filterCategory}
          onFilterCategoryChange={props.onFilterCategoryChange}
          minPrice={productsView.minPrice}
          maxPriceValue={productsView.maxPriceValue}
          maxPriceLimit={productsView.maxPrice}
          onMinPriceChange={props.onMinPriceChange}
          onMaxPriceChange={props.onMaxPriceChange}
          gender={props.ui.gender}
          onGenderChange={props.onGenderChange}
          sortBy={props.ui.sortBy}
          onSortByChange={props.onSortByChange}
          products={productsView.filteredProducts}
          onViewProduct={props.onViewProduct}
          onAddToCart={props.onAddToCart}
          aiOnly={props.ui.aiOnly}
          onAiOnlyChange={props.onAiOnlyChange}
          ratingMin={props.ui.ratingMin}
          onRatingChange={props.onRatingChange}
        />
      } />
      
      <Route path="/cart" element={
        <CartPage
          cart={props.cart}
          onBackToShop={props.onBackToShop}
          onCheckout={props.onCheckout}
          onQtyChange={props.onQtyChange}
          onRemove={props.onRemoveFromCart}
        />
      } />
      
      <Route path="/wishlist" element={
        <WishlistPage
          onViewProduct={(id) => {
            const prod = productsView.products.find(p => p.id === id)
            if (prod) props.onViewProduct(prod)
          }}
          onBackToShop={props.onBackToShop}
          onAddToCart={(_name, id) => {
            const prod = productsView.products.find(p => p.id === id)
            if (prod) props.onAddToCart(prod, 1)
          }}
        />
      } />
      
      <Route path="/product/:id" element={
        productsView.selectedProduct ? (
          <ProductPage
            key={productsView.selectedProduct.id}
            product={productsView.selectedProduct}
            sellingPrice={productsView.selectedSellingPrice}
            mrpPrice={productsView.selectedMrpPrice}
            hasDiscount={productsView.selectedHasDiscount}
            stockLabel={productsView.selectedStockLabel}
            onAddToCart={(product) => props.onAddToCart(product, 1)}
            onBackToShop={props.onBackToShop}
            onGoToCart={() => props.onNav('Cart')}
          />
        ) : <Navigate to="/collection" replace />
      } />
      
      <Route path="/checkout" element={
        <CheckoutPage
          onBackToCart={props.onBackToCart}
          onAction={props.onAction}
        />
      } />
      
      <Route path="/account" element={
        props.isAuthenticated ? (
          <AccountPage
            userRole={props.userRole}
            onLogout={() => {}} // Logout handled by App.tsx
          />
        ) : (
          <AuthPage />
        )
      } />
      
      <Route path="/maison" element={
        <MaisonPage 
          onShop={() => props.onNav('Fragrances')} 
          onSupport={() => props.onNav('Support')} 
          onViewProduct={props.onViewProduct}
        />
      } />
      <Route path="/about" element={<Navigate to="/maison" replace />} />
      
      <Route path="/guide" element={<GuidePage onShop={props.onBackToShop} onSupport={() => props.onNav('Support')} />} />
      <Route path="/guide/:topic" element={<GuidePage onShop={props.onBackToShop} onSupport={() => props.onNav('Support')} />} />
      
      <Route path="/support" element={<SupportPage onNav={props.onNav} onAction={props.onAction} />} />
      <Route path="/support/:section" element={<SupportPage onNav={props.onNav} onAction={props.onAction} />} />
      <Route path="/contact" element={<Navigate to="/support" replace />} />
      
      <Route path="/journal" element={<JournalPage onExploreCollection={props.onBackToShop} />} />
      
      <Route path="/policies" element={<PoliciesPage onSupport={() => props.onNav('Support')} />} />
      <Route path="/policies/:tab" element={<PoliciesPage onSupport={() => props.onNav('Support')} />} />
      
      <Route path="/admin" element={
        props.userRole === 'ROLE_ADMIN' ? (
          <AdminDashboard
            isAdmin={true}
            onToast={props.onAction}
            onProductsChanged={props.onProductsChanged}
          />
        ) : <Navigate to="/admin-login" replace />
      } />
      
      <Route path="/admin-login" element={<AuthPage hideSignup />} />
      
      <Route path="/seller" element={
        props.userRole === 'ROLE_SELLER' ? (
          <ErrorBoundary>
            <SellerDashboard
              onToast={props.onAction}
              onProductsChanged={props.onProductsChanged}
            />
          </ErrorBoundary>
        ) : <Navigate to="/seller-login" replace />
      } />
      <Route path="/seller-login" element={<AuthPage hideSignup />} />
      
      <Route path="*" element={<NotFoundPage onHome={() => props.onNav('Home')} onShop={props.onBackToShop} />} />
    </Routes>
  )
}

export default AppRoutes
