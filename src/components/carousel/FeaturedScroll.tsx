import type { Product } from '../../features/products/productsApi'

type FeaturedScrollProps = {
  items: Product[]
  onSelect: (product: Product) => void
}

function FeaturedScroll({ items, onSelect }: FeaturedScrollProps) {
  if (items.length === 0) {
    return null
  }

  return (
    <div className="scroll-carousel" aria-label="Featured products">
      {items.map((item) => (
        <button key={item.id} className="scroll-card" onClick={() => onSelect(item)}>
          <img src={item.image} alt={item.name} />
          <div>
            <p className="eyebrow">{item.category}</p>
            <p>{item.name}</p>
            <span>{item.price}</span>
          </div>
        </button>
      ))}
    </div>
  )
}

export default FeaturedScroll
