import { useState, useEffect } from 'react'
import scentiaLogo from '../assets/scentia-logo.png'

type HeaderProps = {
  onCart?: () => void
  onNav?: (item: string) => void
  cartCount?: number
  searchQuery?: string
  onSearchChange?: (value: string) => void
  onSearchSubmit?: () => void
  onSearchFocus?: () => void
  isAuthenticated?: boolean
  onLogout?: () => void
}

function Header({ 
  onCart, 
  onNav, 
  cartCount, 
  searchQuery, 
  onSearchChange, 
  onSearchSubmit, 
  onSearchFocus,
  isAuthenticated,
  onLogout
}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [hideTopBar, setHideTopBar] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  
  useEffect(() => {
    let lastScrollY = window.scrollY
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      if (currentScrollY > lastScrollY && currentScrollY > 50) setHideTopBar(true)
      else setHideTopBar(false)
      lastScrollY = currentScrollY
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLinkClick = (item: string) => {
    onNav?.(item)
    setIsMenuOpen(false)
  }

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen)
    if (!isSearchOpen) onSearchFocus?.()
  }

  const handleSearchSubmitLocal = (e: React.FormEvent) => {
    e.preventDefault()
    onSearchSubmit?.()
    setIsSearchOpen(false)
  }

  return (
    <header className={`main-header ${isSearchOpen ? 'search-open' : ''}`}>
      <div className={`header-top-bar ${hideTopBar ? 'hidden' : ''}`}>
        <span>Complimentary shipping on orders over €150</span>
      </div>
      
      <div className="header-main">
        {/* LEFT: Mobile Toggle / Desktop Nav */}
        <div className="header-left">
          <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}>
            {isMenuOpen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            )}
          </button>
          <nav className={`desktop-nav ${isMenuOpen ? 'mobile-nav-active' : ''}`}>
            <a href="#" onClick={(e) => (e.preventDefault(), handleLinkClick('Fragrances'))}>Fragrances</a>
            <a href="#" onClick={(e) => (e.preventDefault(), handleLinkClick('Maison'))}>Maison</a>
            <a href="#" onClick={(e) => (e.preventDefault(), handleLinkClick('Journal'))}>Journal</a>
            <a href="#" onClick={(e) => (e.preventDefault(), handleLinkClick('Concierge'))}>Concierge</a>
          </nav>
        </div>

        {/* CENTER: Logo */}
        <div className="header-center" onClick={() => onNav?.('Home')}>
          <img 
            src={scentiaLogo} 
            alt="SCENTIA" 
            className="brand-mark" 
            width={300} 
            height={90} 
            fetchPriority="high"
          />
        </div>

        {/* RIGHT: Action Icons */}
        <div className="header-right">
          <button className="header-icon-btn" onClick={toggleSearch} aria-label="Search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
          <button className="header-icon-btn" onClick={() => onNav?.('Auth')} aria-label="Account">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle>
            </svg>
          </button>
          {isAuthenticated && (
            <button className="header-icon-btn" onClick={onLogout} aria-label="Sign Out">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line>
              </svg>
            </button>
          )}
          <button className="header-icon-btn" onClick={onCart} aria-label="Cart">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            {cartCount !== undefined && cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        </div>
      </div>
      
      <div className={`search-overlay-bar ${isSearchOpen ? 'active' : ''}`}>
        <form className="search-form" onSubmit={handleSearchSubmitLocal}>
          <label htmlFor="site-search" className="sr-only">Search collection</label>
          <input 
            id="site-search"
            type="text" placeholder="Search collection..." 
            value={searchQuery} onChange={(e) => onSearchChange?.(e.target.value)}
            autoFocus={isSearchOpen}
          />
          <div className="search-actions">
            <button type="submit" className="search-submit-luxury">Search</button>
            <button type="button" onClick={() => setIsSearchOpen(false)} className="search-close-minimal">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        </form>
      </div>
    </header>
  )
}

export default Header
