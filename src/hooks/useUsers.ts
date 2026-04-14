import { useQuery } from '@tanstack/react-query'
import { api } from '../services/api'
import type { User } from '../types/backend'

const fetchUsers = async (): Promise<User[]> => {
  const response = await api.get('/api/admin/users')
  const data = response.data
  if (data && typeof data === 'object' && 'content' in data && Array.isArray(data.content)) {
    return data.content
  }
  return Array.isArray(data) ? data : []
}

export function useUsers(enabled: boolean) {
  return useQuery({
    queryKey: ['admin', 'users'],
    queryFn: fetchUsers,
    enabled
  })
}
