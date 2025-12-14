import type { ApiKey } from '@/types/api-key'

/**
 * Get API key type (dev/prod) based on isActive status
 */
export function getKeyType(apiKey: ApiKey): 'dev' | 'prod' {
  return apiKey.isActive ? 'prod' : 'dev'
}

/**
 * Mask API key for display (shows first 8 characters, masks the rest)
 */
export function maskKey(key: string): string {
  if (key.length <= 8) return '****'
  // Show first 8 characters and mask the rest
  const prefix = key.substring(0, 8)
  const masked = '*'.repeat(Math.min(key.length - 8, 32))
  return prefix + masked
}
