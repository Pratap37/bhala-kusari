'use client'

import { useState } from 'react'
import Link from 'next/link'

// Icon Components
function ExternalLinkIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
      />
    </svg>
  )
}

function CodeIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
      />
    </svg>
  )
}

function SettingsIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
      />
    </svg>
  )
}

export default function SettingsPage() {
  const [alertThreshold, setAlertThreshold] = useState(90)
  const [isEditingThreshold, setIsEditingThreshold] = useState(false)
  const [emailAlertsEnabled, setEmailAlertsEnabled] = useState(true)
  const [allowQueryData, setAllowQueryData] = useState(true)
  const [payAsYouGo, setPayAsYouGo] = useState(false)

  const handleThresholdSave = () => {
    setIsEditingThreshold(false)
    // Here you would save to backend
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold">
              BK
            </div>
            <span className="font-semibold text-gray-900">Bhala Kusari</span>
          </div>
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
                className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md"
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
                className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-md"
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

      {/* Main Content */}
      <main className="flex-1 overflow-auto flex flex-col">
        <div className="p-8 flex-1">
          {/* Breadcrumbs */}
          <nav className="mb-4 text-sm text-gray-600">
            <span>Pages</span>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Settings</span>
          </nav>

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Main Settings */}
            <div className="lg:col-span-2 space-y-6">
              {/* Account Information */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Account Information
                </h2>
                <div className="space-y-3">
                  <div>
                    <span className="text-sm text-gray-600">
                      Account name:{' '}
                    </span>
                    <span className="text-sm font-medium text-gray-900">
                      User
                    </span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">
                      Associated email:{' '}
                    </span>
                    <span className="text-sm font-medium text-gray-900">
                      user@example.com
                    </span>
                  </div>
                </div>
              </div>

              {/* Email Usage Alerts */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                  Email usage alerts
                </h2>
                <p className="text-sm text-gray-600 mb-4">
                  An alert will be sent to your email when your monthly usage
                  reaches the set threshold.
                </p>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-sm text-gray-700">
                    Your alert threshold is currently set to:
                  </span>
                  {isEditingThreshold ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={alertThreshold}
                        onChange={(e) =>
                          setAlertThreshold(Number(e.target.value))
                        }
                        min="0"
                        max="100"
                        className="w-16 px-2 py-1 border border-gray-300 rounded text-sm"
                        autoFocus
                      />
                      <span className="text-sm text-gray-700">%</span>
                      <button
                        onClick={handleThresholdSave}
                        className="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setIsEditingThreshold(false)}
                        className="px-3 py-1 text-sm bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-900">
                        {alertThreshold}
                      </span>
                      <span className="text-sm text-gray-700">%</span>
                      <button
                        onClick={() => setIsEditingThreshold(true)}
                        className="p-1 text-gray-500 hover:text-gray-700"
                        title="Edit threshold"
                      >
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                          />
                        </svg>
                      </button>
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="email-alerts"
                    checked={emailAlertsEnabled}
                    onChange={(e) => setEmailAlertsEnabled(e.target.checked)}
                    className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                  />
                  <label
                    htmlFor="email-alerts"
                    className="text-sm text-gray-700 cursor-pointer"
                  >
                    Enabled
                  </label>
                </div>
              </div>

              {/* Allow use of query data */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Allow use of query data
                </h2>
                <div className="flex items-center gap-3 mb-4">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={allowQueryData}
                      onChange={(e) => setAllowQueryData(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                  <span className="text-sm font-medium text-gray-700">
                    {allowQueryData ? 'ON' : 'OFF'}
                  </span>
                </div>
                <p
                  className={`text-sm ${
                    allowQueryData ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {allowQueryData
                    ? 'ON - We may use queries to improve the quality of our services.'
                    : 'OFF - We will not save your queries.'}
                </p>
              </div>
            </div>

            {/* Right Column - Current Plan */}
            <div className="lg:col-span-1">
              <div className="bg-white border border-gray-200 rounded-lg p-6 sticky top-8">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Current Plan
                </h2>
                <div className="space-y-4">
                  <div>
                    <span className="text-sm text-gray-600">
                      Current plan:{' '}
                    </span>
                    <span className="text-sm font-medium text-gray-900">
                      Researcher 0/1,000
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">Pay as you go</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={payAsYouGo}
                        onChange={(e) => setPayAsYouGo(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                    <span className="text-sm text-gray-600">
                      {payAsYouGo ? 'Enabled' : 'Disabled'}
                    </span>
                  </div>
                  <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
                    Upgrade
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="border-t border-gray-200 bg-white py-6 px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-6 text-sm text-gray-600">
              <a href="#" className="hover:text-gray-900">
                Github
              </a>
              <a href="#" className="hover:text-gray-900">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-gray-900">
                Terms of use
              </a>
              <a href="#" className="hover:text-gray-900">
                Contact
              </a>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span>© 2025 Bhala Kusari. All Rights Reserved</span>
              <button className="p-2 text-gray-600 hover:text-gray-900">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
              </button>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
