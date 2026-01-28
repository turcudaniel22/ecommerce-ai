import type { CSSProperties } from 'react'
import type { Product } from '../features/products/productsApi'
import { useTilt } from '../hooks/useTilt'

type ProductCardProps = {
  product: Product
  onAdd?: (product: Product) => void
  onView?: (product: Product) => void
}

function ProductCard({ product, onAdd, onView }: ProductCardProps) {
  const { tilt, handleMove, resetTilt } = useTilt()

  return (
    <div
      className="product-card"
      onMouseMove={handleMove}
      onMouseLeave={resetTilt}
      onClick={() => onView?.(product)}
      style={
        {
          '--tilt-x': `${tilt.x}deg`,
          '--tilt-y': `${tilt.y}deg`
        } as CSSProperties
      }
    >
      <div className="card-layer card-layer-back" />
      <div className="card-layer card-layer-mid" />
      <div className="card-body">
        <div className="card-image">
          <img src={product.image} alt={product.name} />
          {product.badge && <span className="badge">{product.badge}</span>}
        </div>
        <div className="card-info">
          <div className="card-header">
            <h3>{product.name}</h3>
            <div className="card-meta">
              <span className="pill">{product.category}</span>
              <span className="rating">★ {product.rating.toFixed(1)}</span>
            </div>
          </div>
          <p className="card-description">{product.description}</p>
          <div className="card-footer">
            <div className="price-block">
              <span className="price">{product.price}</span>
              <span className="price-note">{product.size || 'Standard'}</span>
            </div>
            <div className="card-actions">
              <button
                className="solid"
                onClick={(e) => {
                  e.stopPropagation()
                  onAdd?.(product)
                }}
              >
                Add to cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
