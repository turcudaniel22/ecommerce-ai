import { motion } from 'framer-motion'
import type { Product } from '../features/products/productsApi'
import ProductGrid from '../components/ProductGrid'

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
  products,
  onAddToCart,
  onViewProduct
}: ShopPageProps) {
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
      
      {/* Refined Filter Toolbar */}
      <section className="collection-toolbar">
        <div className="toolbar-inner">
          <div className="category-filters-minimal">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-link ${cat === filterCategory ? 'is-active' : ''}`}
                onClick={() => onFilterCategoryChange(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="toolbar-right">
            <div className="product-count-luxury">
              <span>{products.length} Fragrances found</span>
            </div>
            
            <div className="price-filter-popover">
              <span className="eyebrow-small">Price Range</span>
              <div className="price-inputs-luxury">
                <input 
                  type="range" 
                  min={0} 
                  max={maxPriceLimit} 
                  value={minPrice} 
                  onChange={(e) => onMinPriceChange(Number(e.target.value))} 
                />
                <div className="price-labels-row">
                  <span>€{minPrice}</span>
                  <span>€{maxPriceValue}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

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
