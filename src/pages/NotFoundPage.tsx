type NotFoundPageProps = {
  onHome: () => void
  onShop: () => void
}

function NotFoundPage({ onHome, onShop }: NotFoundPageProps) {
  return (
    <section className="not-found-view panel">
      <p className="eyebrow">404</p>
      <h1>That page does not exist</h1>
      <p className="lede">
        The route was not mapped in the storefront. You can return home or go straight to the collection.
      </p>
      <div className="cart-actions">
        <button className="solid" type="button" onClick={onHome}>
          Return home
        </button>
        <button className="ghost" type="button" onClick={onShop}>
          Shop collection
        </button>
      </div>
    </section>
  )
}

export default NotFoundPage
