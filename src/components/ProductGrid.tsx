import type { Product } from '../features/products/productsApi'
import ProductCard from './ProductCard'

type ProductGridProps = {
  products: Product[]
  onAdd?: (product: Product) => void
  id?: string
  onView?: (product: Product) => void
  hideHead?: boolean
}

function ProductGrid({ products, onAdd, onView, id, hideHead = false }: ProductGridProps) {
  return (
    <section className="grid" id={id} style={{ padding: hideHead ? '0' : undefined }}>
      {!hideHead && (
        <div className="section-head">
          <div>
            <p className="eyebrow">Curated Collections</p>
            <h2>Exquisite Scent Edits</h2>
          </div>
          <button className="ghost">Explore all</button>
        </div>
      )}
      <div className="collection-grid-dense">
        {products.map((product, index) => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onAdd={onAdd} 
            onView={onView} 
            index={index}
          />
        ))}
      </div>
    </section>
  )
}

export default ProductGrid
