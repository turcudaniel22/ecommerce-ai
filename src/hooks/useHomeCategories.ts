import { useQuery } from '@tanstack/react-query'
import { api } from '../services/api'
import type { HomeCategory } from '../types/backend'

const fetchHomeCategories = async (): Promise<HomeCategory[]> => {
  const response = await api.get('/api/home-categories')
  return Array.isArray(response.data) ? response.data : []
}

export function useHomeCategories() {
  return useQuery({
    queryKey: ['home-categories'],
    queryFn: fetchHomeCategories
  })
}
