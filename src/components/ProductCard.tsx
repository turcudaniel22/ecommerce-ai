import { type CSSProperties, memo } from 'react'
import type { Product } from '../features/products/productsApi'
import { useTilt } from '../hooks/useTilt'
import { useWishlist } from '../context/WishlistContext'

type ProductCardProps = {
  product: Product
  onAdd?: (product: Product) => void
  onView?: (product: Product) => void
  style?: CSSProperties
  index?: number
}

const ProductCard = memo(({ product, onAdd, onView, style, index = 0 }: ProductCardProps) => {
  const { tilt, handleMove, resetTilt } = useTilt()
  const { isInWishlist, toggleWishlist } = useWishlist()
  const isAboveFold = index < 4
  const favorited = isInWishlist(product.id)
  const hasDiscount = (product.discount ?? 0) > 0 && product.mrpPrice !== undefined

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
        
        <button 
          className={`wishlist-toggle-btn ${favorited ? 'active' : ''}`}
          onClick={(e) => {
            e.stopPropagation()
            toggleWishlist(product.id)
          }}
          aria-label={favorited ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={favorited}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill={favorited ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>

        <img 
          src={product.image} 
          alt={product.name} 
          loading={isAboveFold ? "eager" : "lazy"} 
          fetchPriority={isAboveFold ? "high" : "auto"}
          width={400}
          height={500}
          decoding="async"
        />
        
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
        <h3 className="card-title-luxury">{product.name}</h3>
        <div className="card-price-row">
          <span className="card-price-luxury">{product.price}</span>
          {hasDiscount && (
            <span className="card-mrp-luxury">€{product.mrpPrice.toFixed(2)}</span>
          )}
        </div>
      </div>
    </div>
  )
})

export default ProductCard
