import type { Product } from '../../features/products/productsApi'
import ProductGrid from '../../components/ProductGrid'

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
  aiOnly,
  onAiOnlyChange,
  minPrice,
  maxPriceValue,
  maxPriceLimit,
  onMinPriceChange,
  onMaxPriceChange,
  ratingMin,
  onRatingChange,
  products,
  onAddToCart,
  onViewProduct
}: ShopPageProps) {
  return (
    <section className="shop-view">
      <div className="shop-hero">
        <div>
          <p className="eyebrow">Shop</p>
          <h2>Your beard & hair shelf</h2>
          <p className="lede">Browse every SKU—shampoo, oils, sprays, parfum—and add to cart in 3D-ready view.</p>
        </div>
      </div>
      <section className="filters">
        <div className="filter-row">
          <span className="filter-label">Filter</span>
          {categories.map((cat) => (
            <button
              key={cat}
              className="pill"
              onClick={() => onFilterCategoryChange(cat)}
              style={
                cat === filterCategory
                  ? { borderColor: 'rgba(126, 214, 196, 0.6)', background: 'rgba(126,214,196,0.15)' }
                  : undefined
              }
            >
              {cat}
            </button>
          ))}
          <label className="toggle">
            <input type="checkbox" checked={aiOnly} onChange={(e) => onAiOnlyChange(e.target.checked)} />
            AI picks
          </label>
        </div>
        <div className="filter-search">
          <label className="filter-label">
            Price ${minPrice} - ${maxPriceValue}
          </label>
          <input
            type="range"
            min={0}
            max={maxPriceLimit}
            value={minPrice}
            onChange={(e) => onMinPriceChange(Number(e.target.value))}
          />
          <input
            type="range"
            min={0}
            max={maxPriceLimit}
            value={maxPriceValue}
            onChange={(e) => onMaxPriceChange(Number(e.target.value))}
          />
          <label className="filter-label">Min rating {ratingMin.toFixed(1)}★</label>
          <input
            type="range"
            min={0}
            max={5}
            step={0.5}
            value={ratingMin}
            onChange={(e) => onRatingChange(Number(e.target.value))}
          />
        </div>
      </section>
      <ProductGrid
        products={products}
        onAdd={(product) => onAddToCart(product)}
        onView={(product) => onViewProduct(product)}
        id="shop-page-grid"
      />
    </section>
  )
}

export default ShopPage
