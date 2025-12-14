interface ToastProps {
  message: string
  show: boolean
}

export function Toast({ message, show }: ToastProps) {
  if (!show) return null

  return (
    <div
      className="fixed top-4 right-4 z-50 transition-all duration-300 ease-in-out"
      style={{
        animation: 'slideInRight 0.3s ease-out',
      }}
    >
      <div className="bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 min-w-[250px]">
        <svg
          className="w-5 h-5 shrink-0"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 13l4 4L19 7"
          />
        </svg>
        <span className="font-medium">{message}</span>
      </div>
    </div>
  )
}
