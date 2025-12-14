import { useState, useCallback } from 'react'

interface UseClipboardReturn {
  copiedKeyId: string | null
  showToast: boolean
  copyToClipboard: (text: string, keyId?: string) => Promise<void>
}

export function useClipboard(): UseClipboardReturn {
  const [copiedKeyId, setCopiedKeyId] = useState<string | null>(null)
  const [showToast, setShowToast] = useState(false)

  const copyToClipboard = useCallback(
    async (text: string, keyId?: string): Promise<void> => {
      try {
        await navigator.clipboard.writeText(text)
        if (keyId) {
          setCopiedKeyId(keyId)
          // Reset the copied state after 2 seconds
          setTimeout(() => setCopiedKeyId(null), 2000)
        }
        // Show toast notification
        setShowToast(true)
        setTimeout(() => setShowToast(false), 3000)
      } catch (err) {
        console.error('Failed to copy to clipboard:', err)
        throw new Error('Failed to copy to clipboard. Please try again.')
      }
    },
    []
  )

  return {
    copiedKeyId,
    showToast,
    copyToClipboard,
  }
}
