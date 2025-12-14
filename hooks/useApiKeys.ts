import { useState, useEffect, useCallback } from 'react'
import type { ApiKey } from '@/types/api-key'

interface UseApiKeysReturn {
  apiKeys: ApiKey[]
  loading: boolean
  error: string | null
  fetchApiKeys: () => Promise<void>
  createApiKey: (name: string) => Promise<{ key: string } | null>
  updateApiKey: (
    id: string,
    updates: { name?: string; isActive?: boolean }
  ) => Promise<void>
  deleteApiKey: (id: string) => Promise<void>
  setError: (error: string | null) => void
}

export function useApiKeys(): UseApiKeysReturn {
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchApiKeys = useCallback(async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/api-keys')
      if (!response.ok) throw new Error('Failed to fetch API keys')
      const data = await response.json()
      setApiKeys(data)
      setError(null)
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'An error occurred'
      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }, [])

  const createApiKey = useCallback(
    async (name: string): Promise<{ key: string } | null> => {
      setError(null)

      try {
        const response = await fetch('/api/api-keys', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name }),
        })

        if (!response.ok) {
          const errorData = await response.json()
          throw new Error(errorData.error || 'Failed to create API key')
        }

        const data = await response.json()
        await fetchApiKeys()
        return { key: data.key }
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : 'An error occurred'
        setError(errorMessage)
        return null
      }
    },
    [fetchApiKeys]
  )

  const updateApiKey = useCallback(
    async (
      id: string,
      updates: { name?: string; isActive?: boolean }
    ): Promise<void> => {
      setError(null)

      try {
        const response = await fetch(`/api/api-keys/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(updates),
        })

        if (!response.ok) {
          const errorData = await response.json()
          throw new Error(errorData.error || 'Failed to update API key')
        }

        await fetchApiKeys()
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : 'An error occurred'
        setError(errorMessage)
      }
    },
    [fetchApiKeys]
  )

  const deleteApiKey = useCallback(
    async (id: string): Promise<void> => {
      setError(null)

      try {
        const response = await fetch(`/api/api-keys/${id}`, {
          method: 'DELETE',
        })

        if (!response.ok) {
          const errorData = await response.json()
          throw new Error(errorData.error || 'Failed to delete API key')
        }

        await fetchApiKeys()
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : 'An error occurred'
        setError(errorMessage)
      }
    },
    [fetchApiKeys]
  )

  useEffect(() => {
    fetchApiKeys()
  }, [fetchApiKeys])

  return {
    apiKeys,
    loading,
    error,
    fetchApiKeys,
    createApiKey,
    updateApiKey,
    deleteApiKey,
    setError,
  }
}
