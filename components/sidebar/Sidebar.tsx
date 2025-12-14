import Link from 'next/link'
import { CodeIcon, SettingsIcon, ExternalLinkIcon } from '@/components/icons'

export function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <Link
          href="/"
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold">
            BK
          </div>
          <span className="font-semibold text-gray-900">Bhala Kusari</span>
        </Link>
      </div>
      <nav className="flex-1 p-4">
        <div className="mb-4">
          <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md bg-white text-gray-700">
            <option>Personal</option>
          </select>
        </div>
        <ul className="space-y-1">
          <li>
            <Link
              href="/dashboards"
              className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-md"
            >
              Overview
            </Link>
          </li>
          <li>
            <Link
              href="/playground"
              className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md"
            >
              <CodeIcon className="w-4 h-4" />
              API Playground
            </Link>
          </li>
          <li>
            <Link
              href="/settings"
              className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md"
            >
              <SettingsIcon className="w-4 h-4" />
              Settings
            </Link>
          </li>
          <li>
            <Link
              href="/docs"
              className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md"
            >
              Documentation
              <ExternalLinkIcon className="w-3 h-3" />
            </Link>
          </li>
        </ul>
      </nav>
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
          <div className="flex-1">
            <div className="text-sm font-medium text-gray-900">User</div>
          </div>
        </div>
      </div>
    </aside>
  )
}
