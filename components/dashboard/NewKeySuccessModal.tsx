interface NewKeySuccessModalProps {
  newKey: string
  onCopy: () => void
  onClose: () => void
}

export function NewKeySuccessModal({
  newKey,
  onCopy,
  onClose,
}: NewKeySuccessModalProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
        <h2 className="text-xl font-semibold mb-4">API Key Created</h2>
        <p className="text-gray-600 mb-4">
          Copy your API key now - you won&apos;t be able to see it again:
        </p>
        <div className="mb-4">
          <code className="block p-3 bg-gray-100 rounded border text-sm font-mono break-all">
            {newKey}
          </code>
        </div>
        <div className="flex gap-2">
          <button
            onClick={onCopy}
            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Copy & Close
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
