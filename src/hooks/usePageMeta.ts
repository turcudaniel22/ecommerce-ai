import { useMemo } from 'react'
import type { Product } from '../features/products/productsApi'
import type { PageRoute } from '../store/uiSlice'

type PageMeta = {
  title: string
  description: string
}

export function usePageMeta(currentPage: PageRoute, filterCategory: string, selectedProduct: Product | null): PageMeta {
  return useMemo(() => {
    const baseTitle = 'Artiscentia'
    const baseDescription = 'Luxury perfume house with curated extrait compositions, signature florals, woods, and amber.'

    if (currentPage === 'shop') {
      return {
        title: `Shop | ${baseTitle}`,
        description: `Browse ${filterCategory.toLowerCase()} perfumes, discovery sets, and new arrivals.`
      }
    }

    if (currentPage === 'cart') {
      return {
        title: `Cart | ${baseTitle}`,
        description: 'Review your selections and proceed to checkout.'
      }
    }

    if (currentPage === 'checkout') {
      return {
        title: `Checkout | ${baseTitle}`,
        description: 'Confirm shipping and payment details to place your order.'
      }
    }

    if (currentPage === 'auth') {
      return {
        title: `Account | ${baseTitle}`,
        description: 'Sign in or create your account to manage orders.'
      }
    }

    if (currentPage === 'maison') {
      return {
        title: `Maison | ${baseTitle}`,
        description: 'Discover the house story, sourcing standards, and atelier positioning behind Artiscentia.'
      }
    }

    if (currentPage === 'guide') {
      return {
        title: `Fragrance Guide | ${baseTitle}`,
        description: 'Explore fragrance guidance, discovery-set recommendations, and gifting support.'
      }
    }

    if (currentPage === 'policies') {
      return {
        title: `Policies | ${baseTitle}`,
        description: 'Review store policies for terms, privacy, cookies, and customer care expectations.'
      }
    }

    if (currentPage === 'admin') {
      return {
        title: `Admin | ${baseTitle}`,
        description: 'Manage orders, users, and product inventory.'
      }
    }

    if (currentPage === 'admin-login') {
      return {
        title: `Admin sign in | ${baseTitle}`,
        description: 'Sign in to access the admin dashboard and manage the marketplace.'
      }
    }

    if (currentPage === 'seller') {
      return {
        title: `Seller | ${baseTitle}`,
        description: 'Manage your products, orders, and fulfillment.'
      }
    }

    if (currentPage === 'seller-login') {
      return {
        title: `Seller sign in | ${baseTitle}`,
        description: 'Sign in to manage your seller catalog and orders.'
      }
    }

    if (currentPage === 'support') {
      return {
        title: `Support | ${baseTitle}`,
        description: 'Get help with orders, shipping, and returns.'
      }
    }

    if (currentPage === 'journal') {
      return {
        title: `Journal | ${baseTitle}`,
        description: 'Stories and rituals from the Artiscentia artisanal perfume atelier.'
      }
    }

    if (currentPage === 'not-found') {
      return {
        title: `Page Not Found | ${baseTitle}`,
        description: 'The requested page could not be found.'
      }
    }

    if (currentPage === 'product' && selectedProduct) {
      return {
        title: `${selectedProduct.name} | ${baseTitle}`,
        description: selectedProduct.description || 'Discover luxury perfume composed with depth, balance, and lasting presence.'
      }
    }

    return {
      title: baseTitle,
      description: baseDescription
    }
  }, [currentPage, filterCategory, selectedProduct])
}
