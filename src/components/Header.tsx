import type { MouseEvent } from 'react'

type HeaderProps = {
  onSignIn?: () => void
  onCart?: () => void
  onNav?: (item: string) => void
  cartCount?: number
  searchQuery?: string
  onSearchChange?: (value: string) => void
  onSearchSubmit?: () => void
  onSearchFocus?: () => void
  isAuthenticated?: boolean
  userRole?: string | null
}

function Header({ onSignIn, onCart, onNav, cartCount, searchQuery, onSearchChange, onSearchSubmit, onSearchFocus, isAuthenticated, userRole }: HeaderProps) {
  const isAdmin = userRole?.includes('ADMIN');
  return (
    <header className="nav">
      <div className="logo">royal</div>
      <nav>
        <form
          className="nav-search-inline"
          onSubmit={(e) => {
            e.preventDefault()
            onSearchSubmit?.()
          }}
        >
          <label className="sr-only" htmlFor="nav-search">
            Search products
          </label>
          <input
            id="nav-search"
            type="search"
            placeholder="Search"
            value={searchQuery ?? ''}
            onChange={(e) => onSearchChange?.(e.target.value)}
            onFocus={() => onSearchFocus?.()}
          />
          <button type="submit" aria-label="Search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="7" />
              <line x1="16.65" y1="16.65" x2="22" y2="22" />
            </svg>
          </button>
        </form>
        <a href="/" onClick={(e: MouseEvent<HTMLAnchorElement>) => (e.preventDefault(), onNav?.('Home'))}>
          Home
        </a>
        <a href="#" onClick={(e: MouseEvent<HTMLAnchorElement>) => (e.preventDefault(), onNav?.('Shop'))}>
          Shop
        </a>
        <a href="#" onClick={(e: MouseEvent<HTMLAnchorElement>) => (e.preventDefault(), onNav?.('Hair Styling'))}>
          Hair Styling
        </a>
        <a href="#" onClick={(e: MouseEvent<HTMLAnchorElement>) => (e.preventDefault(), onNav?.('Treatments'))}>
          Treatments
        </a>
        <a href="#" onClick={(e: MouseEvent<HTMLAnchorElement>) => (e.preventDefault(), onNav?.('Support'))}>
          Support
        </a>
        {isAdmin && (
          <a href="#" onClick={(e: MouseEvent<HTMLAnchorElement>) => (e.preventDefault(), onNav?.('Admin'))}>
            Admin
          </a>
        )}
        <a href="#" onClick={(e: MouseEvent<HTMLAnchorElement>) => (e.preventDefault(), onNav?.('Auth'))}>
          Account
        </a>
      </nav>
      <div className="nav-actions">
        <button className="ghost" onClick={onSignIn}>
          {isAuthenticated ? 'Sign out' : 'Sign in'}
        </button>
        <button className="solid" onClick={onCart}>
          Cart ({cartCount ?? 0})
        </button>
      </div>
    </header>
  )
}

export default Header
