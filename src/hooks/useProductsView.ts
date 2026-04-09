import { useEffect, useMemo, useState, useRef } from 'react'
import { LUXURY_CATEGORIES, fetchProducts, searchProducts, mapBackendToProduct } from '../features/products/productsApi'
import type { Product } from '../features/products/productsApi'
import type { PriceRange } from '../store/uiSlice'
import { useFetchState } from './useFetchState'
import { getErrorMessage } from '../utils/getErrorMessage'
import { api } from '../services/api'
import type { PaginatedResponse } from '../types/backend'

type UseProductsViewParams = {
  filterCategory: string
  query: string
  aiOnly: boolean
  priceRange: PriceRange
  ratingMin: number
  selectedProductId: number | null
  refreshToken?: number
}

type PriceTier = {
  id: string
  label: string
  description: string
  min: number
  max: number
}

type UseProductsViewResult = {
  products: Product[]
  loading: boolean
  featured: Product | null
  maxPrice: number
  minPrice: number
  maxPriceValue: number
  selectedProduct: Product | null
  selectedSellingPrice: number
  selectedMrpPrice: number
  selectedHasDiscount: boolean
  selectedStockLabel: string
  categories: string[]
  priceTiers: PriceTier[]
  activePriceTierId: string | null
  filteredProducts: Product[]
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}

export function useProductsView({
  filterCategory,
  query,
  aiOnly,
  priceRange,
  ratingMin,
  selectedProductId,
  refreshToken
}: UseProductsViewParams): UseProductsViewResult {
  const { state: productsState, setLoading, setSuccess, setError } = useFetchState<Product[]>([])
  const { state: selectedProductState, setLoading: setSelectedLoading, setSuccess: setSelectedSuccess } = useFetchState<Product | null>(null)
  const [page, setPage] = useState(0)
  const pageSize = 12

  // Track filters to reset page on change
  useEffect(() => {
    setPage(0)
  }, [filterCategory, query, aiOnly, priceRange?.[0], priceRange?.[1], ratingMin])

  useEffect(() => {
    let isActive = true
    const loadProducts = async () => {
      setLoading()
      try {
        let data: Product[]
        // Simplified check for "All" or searching
        const isDefault = filterCategory === 'All' && !query && ratingMin === 0 && (!priceRange || (priceRange[0] === 0 && priceRange[1] >= 1000))
        
        if (isDefault) {
          data = await fetchProducts(page, pageSize)
        } else {
          data = await searchProducts({
            category: filterCategory !== 'All' ? filterCategory : undefined,
            title: query || undefined,
            minPrice: priceRange ? priceRange[0] : undefined,
            maxPrice: priceRange ? priceRange[1] : undefined,
            page,
            sizeParam: pageSize
          })
        }
        if (!isActive) return
        setSuccess(data)
      } catch (error: unknown) {
        if (!isActive) return
        setError(getErrorMessage(error, 'Failed to load products'))
      }
    }
    loadProducts()
    return () => {
      isActive = false
    }
  }, [setLoading, setSuccess, setError, refreshToken, page, filterCategory, query, priceRange?.[0], priceRange?.[1], ratingMin])

  useEffect(() => {
    if (selectedProductId == null) return
    
    // Fetch from API to get the latest data
    let isActive = true
    const loadSelected = async () => {
      setSelectedLoading()
      try {
        const response = await api.get(`/api/public/products/${selectedProductId}`)
        const p = response.data
        const mapped = mapBackendToProduct(p)
        if (!isActive) return
        setSelectedSuccess(mapped)
      } catch (error) {
        console.error('Failed to load selected product', error)
      }
    }
    loadSelected()
    return () => { isActive = false }
  }, [selectedProductId, setSelectedLoading, setSelectedSuccess])

  const products = productsState.data
  const paginationData = (products as any)._pagination as PaginatedResponse<unknown> | undefined
  const totalPages = paginationData?.totalPages ?? 1
  const loading = productsState.status === 'loading' || productsState.status === 'idle'
  const featured = products.length > 0 ? products[0] : null

  const maxPrice = useMemo(() => {
    if (products.length === 0) return 1000
    return Math.max(...products.map((product) => product.priceValue))
  }, [products])

  const [minPrice, maxPriceValue] = useMemo<[number, number]>(
    () => priceRange ?? [0, maxPrice],
    [priceRange, maxPrice]
  )

  const selectedProduct = selectedProductState.data
  const selectedSellingPrice = selectedProduct?.priceValue ?? 0
  const selectedMrpPrice = selectedProduct?.mrpPrice ?? selectedSellingPrice
  const selectedHasDiscount = (selectedProduct?.discount ?? 0) > 0
  const selectedStockLabel =
    (selectedProduct?.quantity ?? 0) > 10
      ? 'In Stock'
      : (selectedProduct?.quantity ?? 0) > 0
        ? `Only ${selectedProduct?.quantity} left`
        : 'Out of Stock'

  const categories = useMemo(() => ['All', ...LUXURY_CATEGORIES], [])

  const priceTiers: PriceTier[] = useMemo(
    () => [
      { id: 'all', label: 'All', description: 'Show all prices', min: 0, max: maxPrice },
      { id: 'entry', label: 'Entry', description: 'Under $150', min: 0, max: 150 },
      { id: 'mid', label: 'Signature', description: '$150 - $300', min: 150, max: 300 },
      { id: 'high', label: 'Prestige', description: '$300+', min: 300, max: maxPrice }
    ],
    [maxPrice]
  )

  const activePriceTierId = useMemo(() => {
    if (!priceRange) return 'all'
    const tier = priceTiers.find((t) => t.min === priceRange[0] && t.max === priceRange[1])
    return tier?.id ?? null
  }, [priceRange, priceTiers])

  return {
    products,
    loading,
    featured,
    maxPrice,
    minPrice,
    maxPriceValue,
    selectedProduct,
    selectedSellingPrice,
    selectedMrpPrice,
    selectedHasDiscount,
    selectedStockLabel,
    categories,
    priceTiers,
    activePriceTierId,
    filteredProducts: products,
    page,
    totalPages,
    onPageChange: setPage
  }
}
