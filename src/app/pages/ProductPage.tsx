import type { Product } from '../../features/products/productsApi'

type ProductPageProps = {
  product: Product
  sellingPrice: number
  mrpPrice: number
  hasDiscount: boolean
  stockLabel: string
  onAction: (message: string) => void
  onAddToCart: (product: Product) => void
  onBackToShop: () => void
  onGoToCart: () => void
}

function ProductPage({
  product,
  sellingPrice,
  mrpPrice,
  hasDiscount,
  stockLabel,
  onAction,
  onAddToCart,
  onBackToShop,
  onGoToCart
}: ProductPageProps) {
  return (
    <section className="product-detail">
      <div className="product-detail-grid">
        <div className="product-detail-media">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="product-detail-info">
          <p className="eyebrow">{product.category}</p>
          <h2>{product.name}</h2>
          <p className="rating"> {product.rating.toFixed(1)}</p>
          <p className="lede">{product.description}</p>
          <div className="detail-meta">
            <span className="pill">{product.size || 'Standard'}</span>
            <span className="pill">{stockLabel}</span>
            {product.discount && product.discount > 0 && <span className="pill">{product.discount}% off</span>}
          </div>
          <div className="detail-price-row">
            <div className="detail-price-stack">
              <span className="price">${sellingPrice}</span>
              {hasDiscount && <span className="price-strike">${mrpPrice}</span>}
            </div>
            <div className="detail-actions">
              <button className="ghost" onClick={() => onAction(`Loading 3D view for ${product.name}`)}>
                3D view
              </button>
              <button className="solid" onClick={() => onAddToCart(product)}>
                Add to cart
              </button>
            </div>
          </div>
          <div className="detail-panels">
            <div className="panel">
              <p className="eyebrow">Highlights</p>
              <ul>
                <li>Free delivery over $50</li>
                <li>AI fit & scent pairing</li>
                <li>Next-day dispatch</li>
              </ul>
            </div>
            <div className="panel">
              <p className="eyebrow">Notes</p>
              <p className="mini">Top: Citrus & spice  Heart: Woods  Base: Amber (sample copy)</p>
            </div>
            <div className="panel">
              <p className="eyebrow">Shipping</p>
              <p className="mini">Standard 3-5 days  Express 2 days  Returns within 30 days.</p>
            </div>
          </div>
          <div className="detail-nav">
            <button className="ghost" onClick={onBackToShop}>
              Back to shop
            </button>
            <button className="ghost" onClick={onGoToCart}>
              Go to cart
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProductPage
