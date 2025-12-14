'use client'

import { useState } from 'react'
import { Sidebar } from '@/components/sidebar/Sidebar'
import { ApiKeysTable } from '@/components/dashboard/ApiKeysTable'
import { CreateApiKeyModal } from '@/components/dashboard/CreateApiKeyModal'
import { NewKeySuccessModal } from '@/components/dashboard/NewKeySuccessModal'
import { ErrorMessage } from '@/components/ui/ErrorMessage'
import { Toast } from '@/components/ui/Toast'
import { useApiKeys } from '@/hooks/useApiKeys'
import { useClipboard } from '@/hooks/useClipboard'

export default function DashboardPage() {
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [newKey, setNewKey] = useState<string | null>(null)

  const {
    apiKeys,
    loading,
    error,
    createApiKey,
    updateApiKey,
    deleteApiKey,
    setError,
  } = useApiKeys()

  const { copiedKeyId, showToast, copyToClipboard } = useClipboard()

  const handleCreate = async (name: string) => {
    const result = await createApiKey(name)
    if (result) {
      setNewKey(result.key)
      setShowCreateModal(false)
    }
  }

  const handleCopyAndClose = async () => {
    if (newKey) {
      try {
        await copyToClipboard(newKey)
        setNewKey(null)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to copy')
      }
    }
  }

  const handleCopyKey = async (text: string, keyId: string) => {
    try {
      await copyToClipboard(text, keyId)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to copy')
    }
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Breadcrumbs */}
          <nav className="mb-4 text-sm text-gray-600">
            <span>Pages</span>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Overview</span>
          </nav>

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Overview</h1>
          </div>

          {/* Error Message */}
          {error && <ErrorMessage message={error} />}

          {/* Toast Notification */}
          <Toast message="API key copied to clipboard!" show={showToast} />

          {/* New Key Success Modal */}
          {newKey && (
            <NewKeySuccessModal
              newKey={newKey}
              onCopy={handleCopyAndClose}
              onClose={() => setNewKey(null)}
            />
          )}

          {/* API Keys Section */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">API Keys</h2>
              <button
                onClick={() => setShowCreateModal(true)}
                className="w-8 h-8 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded-md text-gray-700 font-semibold"
              >
                +
              </button>
            </div>
            <p className="text-sm text-gray-600 mb-6">
              The key is used to authenticate your requests to the{' '}
              <a href="#" className="text-blue-600 underline">
                Research API
              </a>
              . To learn more, see the{' '}
              <a href="#" className="text-blue-600 underline">
                documentation page
              </a>
              .
            </p>

            <ApiKeysTable
              apiKeys={apiKeys}
              loading={loading}
              onUpdate={updateApiKey}
              onDelete={deleteApiKey}
              onCopy={handleCopyKey}
              copiedKeyId={copiedKeyId}
            />
          </div>
        </div>
      </main>

      {/* Create Modal */}
      <CreateApiKeyModal
        isOpen={showCreateModal}
        onSubmit={handleCreate}
        onClose={() => {
          setShowCreateModal(false)
          setError(null)
        }}
        error={error}
      />
    </div>
  )
}
