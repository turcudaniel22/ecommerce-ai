/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useContext, useEffect, useCallback, type ReactNode } from 'react'
import { api } from '../services/api'
import { useAuth } from './AuthContext'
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

interface WishlistContextType {
  items: WishlistItem[]
  loading: boolean
  page: number
  setPage: (page: number) => void
  totalPages: number
  addToWishlist: (productId: number) => Promise<void>
  removeFromWishlist: (productId: number) => Promise<void>
  toggleWishlist: (productId: number) => Promise<void>
  isInWishlist: (productId: number) => boolean
  refresh: () => Promise<void>
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined)

export const WishlistProvider = ({ children }: { children: ReactNode }) => {
  const { isAuthenticated } = useAuth()
  const dispatch = useAppDispatch()
  const [items, setItems] = useState<WishlistItem[]>([])
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(0)
  const [totalPages, setTotalPages] = useState(1)

  const fetchWishlist = useCallback(async () => {
    if (!isAuthenticated) {
      setItems([])
      return
    }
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
    if (items.some(item => item.productId === productId)) {
      await removeFromWishlist(productId)
    } else {
      await addToWishlist(productId)
    }
  }

  const isInWishlist = (productId: number) => {
    return items.some(item => item.productId === productId)
  }

  return (
    <WishlistContext.Provider value={{ 
      items, loading, page, setPage, totalPages, 
      addToWishlist, removeFromWishlist, toggleWishlist, isInWishlist,
      refresh: fetchWishlist 
    }}>
      {children}
    </WishlistContext.Provider>
  )
}

export const useWishlist = () => {
  const context = useContext(WishlistContext)
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider')
  }
  return context
}
