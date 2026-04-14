import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import {
  fetchProducts,
  searchProducts,
  mapBackendToProduct,
  type PaginatedProductList,
  type Product
} from '../features/products/productsApi'
import type { PriceRange } from '../store/uiSlice'
import { api } from '../services/api'
import { useCategories } from './useCategories'

type UseProductsViewParams = {
  filterCategory: string
  query: string
  aiOnly: boolean
  priceRange: PriceRange
  ratingMin: number
  gender: string
  sortBy: string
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
  gender,
  sortBy,
  selectedProductId,
  refreshToken
}: UseProductsViewParams): UseProductsViewResult {
  const minSelectedPrice = priceRange[0]
  const maxSelectedPrice = priceRange[1]
  
  const [page, setPage] = useState(0)
  const pageSize = 12

  // Reset page when filters change
  const filterKey = JSON.stringify({ filterCategory, query, aiOnly, minSelectedPrice, maxSelectedPrice, ratingMin, gender, sortBy })
  useMemo(() => setPage(0), [filterKey])

  const { data: backendCategories = [] } = useCategories()

  const { data: productsData, isLoading: isProductsLoading } = useQuery({
    queryKey: ['products', { filterCategory, query, aiOnly, minSelectedPrice, maxSelectedPrice, ratingMin, gender, sortBy, page, refreshToken }],
    queryFn: async () => {
      const isDefault =
        filterCategory === 'All' &&
        !query &&
        ratingMin === 0 &&
        minSelectedPrice === 0 &&
        maxSelectedPrice >= 1000 &&
        gender === 'unisex' &&
        sortBy === 'popularity'
      
      if (isDefault) {
        return await fetchProducts(page, pageSize)
      } else {
        return await searchProducts({
          category: filterCategory !== 'All' ? filterCategory : undefined,
          title: query || undefined,
          minPrice: minSelectedPrice,
          maxPrice: maxSelectedPrice,
          page,
          sizeParam: pageSize,
          sort: sortBy === 'popularity' ? ['id', 'desc'] : sortBy === 'newest' ? ['createdAt', 'desc'] : sortBy === 'price_low_high' ? ['sellingPrice', 'asc'] : sortBy === 'price_high_low' ? ['sellingPrice', 'desc'] : undefined
        })
      }
    }
  })

  const { data: selectedProduct, isLoading: isSelectedLoading } = useQuery({
    queryKey: ['product', selectedProductId],
    queryFn: async () => {
      if (selectedProductId == null) return null
      const response = await api.get(`/api/public/products/${selectedProductId}`)
      return mapBackendToProduct(response.data)
    },
    enabled: selectedProductId != null
  })

  const products = productsData || ([] as PaginatedProductList)
  const paginationData = productsData?._pagination
  const totalPages = paginationData?.totalPages ?? 1
  const loading = isProductsLoading || isSelectedLoading
  const featured = products.length > 0 ? products[0] : null

  const maxPrice = useMemo(() => {
    if (products.length === 0) return 1000
    return Math.max(...products.map((product) => product.priceValue))
  }, [products])

  const [minPrice, maxPriceValue] = useMemo<[number, number]>(
    () => [minSelectedPrice, maxSelectedPrice ?? maxPrice],
    [maxPrice, maxSelectedPrice, minSelectedPrice]
  )

  const categories = useMemo(() => {
    const leafCategories = backendCategories
      .filter(c => Number(c.level) >= 3)
      .map(c => c.name || '');
      
    return ['All', ...leafCategories]
  }, [backendCategories])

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

  const selectedSellingPrice = selectedProduct?.priceValue ?? 0
  const selectedMrpPrice = selectedProduct?.mrpPrice ?? selectedSellingPrice
  const selectedHasDiscount = (selectedProduct?.discount ?? 0) > 0
  const selectedStockLabel =
    (selectedProduct?.quantity ?? 0) > 10
      ? 'In Stock'
      : (selectedProduct?.quantity ?? 0) > 0
        ? `Only ${selectedProduct?.quantity} left`
        : 'Out of Stock'

  return {
    products,
    loading,
    featured,
    maxPrice,
    minPrice,
    maxPriceValue,
    selectedProduct: selectedProduct || null,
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
    onPageChange: (nextPage) => {
      setPage(nextPage)
    }
  }
}
