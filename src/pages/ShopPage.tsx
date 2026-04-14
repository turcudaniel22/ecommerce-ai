import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import type { Product } from '../features/products/productsApi'
import ProductGrid from '../components/ProductGrid'
import FilterSidebar, { type FilterState } from '../components/FilterSidebar'

type ShopPageProps = {
  categories: string[]
  filterCategory: string
  onFilterCategoryChange: (value: string) => void
  aiOnly: boolean
  onAiOnlyChange: (value: boolean) => void
  minPrice: number
  maxPriceValue: number
  maxPriceLimit: number
  onMinPriceChange: (value: number) => void
  onMaxPriceChange: (value: number) => void
  ratingMin: number
  onRatingChange: (value: number) => void
  gender: string
  onGenderChange: (value: string) => void
  sortBy: string
  onSortByChange: (value: string) => void
  products: Product[]
  onAddToCart: (product: Product) => void
  onViewProduct: (product: Product) => void
}

function ShopPage({
  categories,
  filterCategory,
  onFilterCategoryChange,
  minPrice,
  maxPriceValue,
  maxPriceLimit,
  onMinPriceChange,
  onMaxPriceChange,
  gender,
  onGenderChange,
  sortBy,
  onSortByChange,
  products,
  onAddToCart,
  onViewProduct
}: ShopPageProps) {
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  const handleApplyFilters = (newFilters: FilterState) => {
    // Scent/Category
    if (newFilters.scent.length > 0) {
      onFilterCategoryChange(newFilters.scent[0]);
    } else {
      onFilterCategoryChange('All');
    }

    // Price
    onMaxPriceChange(newFilters.price);
    
    // Gender
    onGenderChange(newFilters.gender);

    // Sort By
    onSortByChange(newFilters.sortBy);

    setIsFilterOpen(false);
  }

  return (
    <article className="shop-view-editorial">
      {/* Editorial Header */}
      <header className="collection-header-luxury">
        <div className="collection-header-content">
          <p className="eyebrow">The Atelier</p>
          <h1 className="serif">The Fragrance Collection</h1>
          <p className="lede">
            Explore our curated selection of high-concentration extraits and rare elixirs. 
            Each creation is a testament to the art of artisanal extraction.
          </p>
        </div>
      </header>
      
      {/* Action Bar with Filter Toggle */}
      <section className="shop-action-bar">
        <button className="filter-toggle-btn" onClick={() => setIsFilterOpen(true)}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line>
            <line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line>
            <line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line>
            <line x1="1" y1="14" x2="7" y2="14"></line><line x1="9" y1="8" x2="15" y2="8"></line>
            <line x1="17" y1="16" x2="23" y2="16"></line>
          </svg>
          Filter & Refine
        </button>
        <div className="product-count-luxury">
          {products.length} {products.length === 1 ? 'Fragrance' : 'Fragrances'}
        </div>
      </section>

      {/* Side Filter Drawer */}
      <AnimatePresence>
        {isFilterOpen && (
          <>
            <motion.div 
              className="drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFilterOpen(false)}
            />
            <motion.aside 
              className="shop-filter-drawer"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <div className="drawer-header-luxury">
                <h2 className="eyebrow">Refine Collection</h2>
                <button className="drawer-close-minimal" onClick={() => setIsFilterOpen(false)}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              </div>

              <FilterSidebar 
                initialFilters={{
                  scent: filterCategory !== 'All' ? [filterCategory] : [],
                  price: maxPriceValue,
                  gender: gender,
                  sortBy: sortBy
                }}
                onApplyFilters={handleApplyFilters}
                resultCount={products.length}
              />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Grid Display */}
      <div className="collection-grid-wrap">
        <ProductGrid
          products={products}
          onAdd={(product) => onAddToCart(product)}
          onView={(product) => onViewProduct(product)}
          id="collection-editorial-grid"
          hideHead={true}
        />
      </div>

      {/* Discover More CTA */}
      {products.length === 0 && (
        <div className="collection-empty-state">
          <p className="serif">No fragrances match your selection.</p>
          <button className="underline-btn" onClick={() => onFilterCategoryChange('All')}>
            Clear all filters
          </button>
        </div>
      )}
    </article>
  )
}

export default ShopPage
