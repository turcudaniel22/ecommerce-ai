import type { Product } from '../features/products/productsApi'
import ProductCard from './ProductCard'

type ProductGridProps = {
  products: Product[]
  onAdd?: (product: Product) => void
  id?: string
  onView?: (product: Product) => void
}

function ProductGrid({ products, onAdd, onView, id }: ProductGridProps) {
  return (
    <section className="grid" id={id}>
      <div className="section-head">
        <div>
          <p className="eyebrow">Curated grooming</p>
          <h2>3D-ready beard & hair picks</h2>
        </div>
        <button className="ghost">View all</button>
      </div>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onAdd={onAdd} onView={onView} />
        ))}
      </div>
    </section>
  )
}

export default ProductGrid
