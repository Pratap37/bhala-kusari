import { useState } from 'react'
import type { ApiKey } from '@/types/api-key'
import { EyeIcon, CopyIcon, EditIcon, DeleteIcon } from '@/components/icons'
import { getKeyType, maskKey } from '@/utils/apiKeyUtils'

interface ApiKeysTableProps {
  apiKeys: ApiKey[]
  loading: boolean
  onUpdate: (id: string, updates: { name?: string; isActive?: boolean }) => void
  onDelete: (id: string) => void
  onCopy: (text: string, keyId: string) => void
  copiedKeyId: string | null
}

export function ApiKeysTable({
  apiKeys,
  loading,
  onUpdate,
  onDelete,
  onCopy,
  copiedKeyId,
}: ApiKeysTableProps) {
  const [editingId, setEditingId] = useState<string | null>(null)
  const [visibleKeys, setVisibleKeys] = useState<Set<string>>(new Set())

  const toggleKeyVisibility = (id: string) => {
    const newVisible = new Set(visibleKeys)
    if (newVisible.has(id)) {
      newVisible.delete(id)
    } else {
      newVisible.add(id)
    }
    setVisibleKeys(newVisible)
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this API key?')) {
      onDelete(id)
    }
  }

  if (loading) {
    return <div className="text-center py-12 text-gray-600">Loading...</div>
  }

  if (apiKeys.length === 0) {
    return (
      <div className="text-center py-12 text-gray-600">
        No API keys found. Create your first one!
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
              NAME
            </th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
              TYPE
            </th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
              USAGE
            </th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
              KEY
            </th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
              OPTIONS
            </th>
          </tr>
        </thead>
        <tbody>
          {apiKeys.map((apiKey) => (
            <tr
              key={apiKey.id}
              className="border-b border-gray-100 hover:bg-gray-50"
            >
              <td className="py-4 px-4">
                {editingId === apiKey.id ? (
                  <input
                    type="text"
                    defaultValue={apiKey.name}
                    onBlur={(e) => {
                      if (e.target.value !== apiKey.name) {
                        onUpdate(apiKey.id, {
                          name: e.target.value,
                        })
                      }
                      setEditingId(null)
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.currentTarget.blur()
                      }
                      if (e.key === 'Escape') {
                        setEditingId(null)
                      }
                    }}
                    className="px-2 py-1 border border-blue-500 rounded text-sm"
                    autoFocus
                  />
                ) : (
                  <span className="text-sm text-gray-900">{apiKey.name}</span>
                )}
              </td>
              <td className="py-4 px-4">
                <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-700">
                  {getKeyType(apiKey)}
                </span>
              </td>
              <td className="py-4 px-4">
                <span className="text-sm text-gray-600">
                  {apiKey.lastUsed ? '1' : '0'}
                </span>
              </td>
              <td className="py-4 px-4">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={
                      visibleKeys.has(apiKey.id)
                        ? apiKey.key
                        : maskKey(apiKey.key)
                    }
                    onClick={() => onCopy(apiKey.key, apiKey.id)}
                    className="px-3 py-1.5 bg-gray-50 border border-gray-300 rounded text-sm font-mono text-gray-700 w-64 cursor-pointer hover:bg-gray-100 transition-colors"
                    title="Click to copy"
                  />
                </div>
              </td>
              <td className="py-4 px-4">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleKeyVisibility(apiKey.id)}
                    className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded"
                    title="Toggle visibility"
                  >
                    <EyeIcon className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onCopy(apiKey.key, apiKey.id)}
                    className={`p-1.5 rounded transition-colors ${
                      copiedKeyId === apiKey.id
                        ? 'text-green-600 bg-green-50 hover:bg-green-100'
                        : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                    }`}
                    title={copiedKeyId === apiKey.id ? 'Copied!' : 'Copy'}
                  >
                    <CopyIcon className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setEditingId(apiKey.id)}
                    className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded"
                    title="Edit"
                  >
                    <EditIcon className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(apiKey.id)}
                    className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded"
                    title="Delete"
                  >
                    <DeleteIcon className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
