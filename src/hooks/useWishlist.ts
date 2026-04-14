import { useState, useCallback, useEffect } from 'react'
import { api } from '../services/api'
import { useAuth } from '../context/AuthContext'
import { useAppDispatch } from '../store/hooks'
import { setToast } from '../store/uiSlice'
import { getErrorMessage } from '../utils/getErrorMessage'

export type WishlistItem = {
  id: number
  productId: number
  productName: string
  productImage: string
  productSellingPrice: number
}

export function useWishlist() {
  const { isAuthenticated } = useAuth()
  const dispatch = useAppDispatch()
  const [items, setItems] = useState<WishlistItem[]>([])
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(0)
  const [totalPages, setTotalPages] = useState(1)

  const fetchWishlist = useCallback(async () => {
    if (!isAuthenticated) return
    setLoading(true)
    try {
      const response = await api.get('/api/wishlist', {
        params: { page, size: 12 }
      })
      setItems(response.data.content || [])
      setTotalPages(response.data.totalPages || 1)
    } catch (error: unknown) {
      console.error("Failed to fetch wishlist", error)
    } finally {
      setLoading(false)
    }
  }, [isAuthenticated, page])

  useEffect(() => {
    fetchWishlist()
  }, [fetchWishlist])

  const addToWishlist = async (productId: number) => {
    if (!isAuthenticated) {
      dispatch(setToast({ message: 'Please sign in to use wishlist', type: 'error' }))
      return
    }
    try {
      await api.post(`/api/wishlist/add/${productId}`)
      dispatch(setToast({ message: 'Added to wishlist' }))
      fetchWishlist()
    } catch (error: unknown) {
      dispatch(setToast({ message: getErrorMessage(error, 'Failed to add to wishlist'), type: 'error' }))
    }
  }

  const removeFromWishlist = async (productId: number) => {
    try {
      await api.delete(`/api/wishlist/remove/${productId}`)
      dispatch(setToast({ message: 'Removed from wishlist' }))
      fetchWishlist()
    } catch (error: unknown) {
      dispatch(setToast({ message: getErrorMessage(error, 'Failed to remove from wishlist'), type: 'error' }))
    }
  }

  const toggleWishlist = async (productId: number) => {
    if (isInWishlist(productId)) {
      await removeFromWishlist(productId)
    } else {
      await addToWishlist(productId)
    }
  }

  const isInWishlist = (productId: number) => {
    return items.some(item => item.productId === productId)
  }

  return {
    items,
    loading,
    page,
    setPage,
    totalPages,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    isInWishlist,
    refresh: fetchWishlist
  }
}
