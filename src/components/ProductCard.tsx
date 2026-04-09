import type { CSSProperties } from 'react'
import type { Product } from '../features/products/productsApi'
import { useTilt } from '../hooks/useTilt'

type ProductCardProps = {
  product: Product
  onAdd?: (product: Product) => void
  onView?: (product: Product) => void
  style?: CSSProperties
}

function ProductCard({ product, onAdd, onView, style }: ProductCardProps) {
  const { tilt, handleMove, resetTilt } = useTilt()

  return (
    <div 
      className="product-card-luxury" 
      style={style}
      onClick={() => onView?.(product)}
    >
      <div 
        className="card-visual-area" 
        onMouseMove={handleMove}
        onMouseLeave={resetTilt}
        style={{
          transform: tilt.active ? `perspective(1000px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg) scale3d(1.03, 1.03, 1.03)` : 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)',
          transition: tilt.active ? 'none' : 'transform 0.5s ease-out'
        }}
      >
        {product.badge && <span className="card-badge-luxury">{product.badge}</span>}
        <img src={product.image} alt={product.name} loading="lazy" />
        
        <div className="card-overlay-actions">
          <button 
            className="quick-add-btn"
            onClick={(e) => {
              e.stopPropagation();
              onAdd?.(product);
            }}
          >
            --ADD TO CART--
          </button>
        </div>
      </div>

      <div className="card-info-area">
        <p className="eyebrow-mini">{product.category}</p>
        <h4 className="card-title-luxury">{product.name}</h4>
        <div className="card-price-row">
          <span className="card-price-luxury">{product.price}</span>
          {product.discount > 0 && (
            <span className="card-mrp-luxury">€{product.mrpPrice.toFixed(2)}</span>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductCard
