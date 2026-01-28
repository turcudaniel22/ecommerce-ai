import { useQuery } from '@tanstack/react-query'
import { api } from '../services/api'
import type { User } from '../types/backend'

const fetchUsers = async (): Promise<User[]> => {
  const response = await api.get('/api/admin/users')
  return response.data ?? []
}

export function useUsers(enabled: boolean) {
  return useQuery({
    queryKey: ['admin', 'users'],
    queryFn: fetchUsers,
    enabled
  })
}
