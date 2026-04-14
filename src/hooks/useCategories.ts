import { useQuery } from '@tanstack/react-query'
import { api } from '../services/api'
import type { Category } from '../types/backend'

const fetchCategories = async (): Promise<Category[]> => {
  const response = await api.get('/api/categories')
  return Array.isArray(response.data) ? response.data : []
}

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: fetchCategories
  })
}
