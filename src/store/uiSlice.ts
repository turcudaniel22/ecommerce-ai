import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export type PageRoute =
  | 'home'
  | 'shop'
  | 'cart'
  | 'checkout'
  | 'auth'
  | 'product'
  | 'maison'
  | 'guide'
  | 'policies'
  | 'admin'
  | 'admin-login'
  | 'seller'
  | 'seller-login'
  | 'support'
  | 'journal'
  | 'not-found'
export type PriceRange = [number, number]
export type ToastType = 'success' | 'error'

export type UiState = {
  currentPage: PageRoute
  toast: string | null
  toastType: ToastType
  filterCategory: string
  query: string
  aiOnly: boolean
  priceRange: PriceRange | null
  ratingMin: number
  gender: string
  sortBy: string
  selectedProductId: number | null
  productsRefreshToken: number
}

const initialState: UiState = {
  currentPage: 'home',
  toast: null,
  toastType: 'success',
  filterCategory: 'All',
  query: '',
  aiOnly: false,
  priceRange: null,
  ratingMin: 0,
  gender: 'unisex',
  sortBy: 'popularity',
  selectedProductId: null,
  productsRefreshToken: 0
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setCurrentPage(state, action: PayloadAction<PageRoute>) {
      state.currentPage = action.payload
    },
    setToast(state, action: PayloadAction<{ message: string | null; type?: ToastType }>) {
      state.toast = action.payload.message
      state.toastType = action.payload.type || 'success'
    },
    clearToast(state) {
      state.toast = null
      state.toastType = 'success'
    },
    setFilterCategory(state, action: PayloadAction<string>) {
      state.filterCategory = action.payload
    },
    setQuery(state, action: PayloadAction<string>) {
      state.query = action.payload
    },
    setAiOnly(state, action: PayloadAction<boolean>) {
      state.aiOnly = action.payload
    },
    setPriceRange(state, action: PayloadAction<PriceRange | null>) {
      state.priceRange = action.payload
    },
    setRatingMin(state, action: PayloadAction<number>) {
      state.ratingMin = action.payload
    },
    setGender(state, action: PayloadAction<string>) {
      state.gender = action.payload
    },
    setSortBy(state, action: PayloadAction<string>) {
      state.sortBy = action.payload
    },
    setSelectedProductId(state, action: PayloadAction<number | null>) {
      state.selectedProductId = action.payload
    },
    bumpProductsRefreshToken(state) {
      state.productsRefreshToken += 1
    }
  }
})

export const {
  clearToast,
  setAiOnly,
  setCurrentPage,
  setFilterCategory,
  setPriceRange,
  setQuery,
  setRatingMin,
  setGender,
  setSortBy,
  setSelectedProductId,
  setToast,
  bumpProductsRefreshToken
} = uiSlice.actions

export default uiSlice.reducer
