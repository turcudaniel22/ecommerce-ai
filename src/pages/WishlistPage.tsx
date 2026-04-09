import React from 'react'
import type { WishlistItem } from '../hooks/useWishlist'

type WishlistPageProps = {
  items: WishlistItem[]
  loading: boolean
  onRemove: (productId: number) => void
  onViewProduct: (productId: number) => void
  onBackToShop: () => void
  onAddToCart: (productName: string, productId: number) => void
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}

const WishlistPage: React.FC<WishlistPageProps> = ({
  items,
  loading,
  onRemove,
  onViewProduct,
  onBackToShop,
  onAddToCart,
  page,
  totalPages,
  onPageChange
}) => {
  if (loading && items.length === 0) {
    return <div className="loading">Loading your wishlist...</div>
  }

  return (
    <section className="wishlist-page">
      <div className="wishlist-hero">
        <p className="eyebrow">Your selection</p>
        <h2>Wishlist</h2>
        <p className="lede">A curated collection of your favorite Scentia compositions.</p>
      </div>

      {items.length === 0 ? (
        <div className="wishlist-empty panel">
          <p>Your wishlist is currently empty.</p>
          <button className="solid" onClick={onBackToShop}>
            Explore collection
          </button>
        </div>
      ) : (
        <>
          <div className="wishlist-grid">
            {items.map((item) => (
              <div className="wishlist-item" key={item.id}>
                <div className="wishlist-item-image" onClick={() => onViewProduct(item.productId)}>
                  <img src={item.productImage || 'https://via.placeholder.com/300'} alt={item.productName} />
                </div>
                <div className="wishlist-item-info">
                  <h3 onClick={() => onViewProduct(item.productId)}>{item.productName}</h3>
                  <p className="wishlist-item-price">${item.productSellingPrice.toFixed(2)}</p>
                  <div className="wishlist-item-actions">
                    <button className="solid" onClick={() => onAddToCart(item.productName, item.productId)}>
                      --ADD TO CART--
                    </button>
                    <button className="ghost" onClick={() => onViewProduct(item.productId)}>
                      View
                    </button>
                    <button className="ghost danger" onClick={() => onRemove(item.productId)} title="Remove">
                      ✕
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="shop-pagination" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', padding: '4rem 0' }}>
              <button className="ghost" onClick={() => onPageChange(page - 1)} disabled={page === 0}>
                Previous
              </button>
              <span style={{ alignSelf: 'center' }}>
                Page {page + 1} of {totalPages}
              </span>
              <button className="ghost" onClick={() => onPageChange(page + 1)} disabled={page === totalPages - 1}>
                Next
              </button>
            </div>
          )}
        </>
      )}
    </section>
  )
}

export default WishlistPage
