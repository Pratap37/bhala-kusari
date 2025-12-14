'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import type { ApiKey } from '@/types/api-key'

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

function SparkleIcon({ className }: { className?: string }) {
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
        d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
      />
    </svg>
  )
}

function CopyIcon({ className }: { className?: string }) {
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
        d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
      />
    </svg>
  )
}

export default function PlaygroundPage() {
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([])
  const [selectedKey, setSelectedKey] = useState<string>('')
  const [activeTab, setActiveTab] = useState<'search' | 'extract' | 'crawl'>(
    'search'
  )
  const [query, setQuery] = useState('')
  const [includeAnswer, setIncludeAnswer] = useState('none')
  const [showAdditionalFields, setShowAdditionalFields] = useState(false)
  const [codeLanguage, setCodeLanguage] = useState<
    'python' | 'javascript' | 'shell'
  >('python')
  const [viewMode, setViewMode] = useState<'code' | 'response'>('code')
  const [showToast, setShowToast] = useState(false)

  // Fetch API keys
  useEffect(() => {
    const fetchApiKeys = async () => {
      try {
        const response = await fetch('/api/api-keys')
        if (response.ok) {
          const data = await response.json()
          setApiKeys(data)
          if (data.length > 0) {
            setSelectedKey(data[0].id)
          }
        }
      } catch (err) {
        console.error('Failed to fetch API keys:', err)
      }
    }
    fetchApiKeys()
  }, [])

  const selectedApiKey = apiKeys.find((k) => k.id === selectedKey)
  const maskedKey = selectedApiKey
    ? selectedApiKey.key.substring(0, 8) + '*'.repeat(32)
    : ''

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setShowToast(true)
      setTimeout(() => setShowToast(false), 3000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  const getCodeSnippet = () => {
    const key = selectedApiKey?.key || 'your-api-key'
    const queryValue = query || ''

    switch (codeLanguage) {
      case 'python':
        return `# To install: pip install tavily-python
from tavily import TavilyClient

client = TavilyClient("${key}")
response = client.search(
    query="${queryValue}"
)
print(response)`
      case 'javascript':
        return `// To install: npm install tavily
import { TavilyClient } from 'tavily';

const client = new TavilyClient("${key}");
const response = await client.search({
  query: "${queryValue}"
});
console.log(response);`
      case 'shell':
        return `curl -X POST "https://api.tavily.com/search" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer ${key}" \\
  -d '{
    "query": "${queryValue}"
  }'`
      default:
        return ''
    }
  }

  const handleTryExample = () => {
    setQuery('What are the latest updates with Nvidia?')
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
                className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-md"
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

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Breadcrumbs */}
          <nav className="mb-4 text-sm text-gray-600">
            <span>Pages</span>
            <span className="mx-2">/</span>
            <span className="text-gray-900">API Playground</span>
          </nav>

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              API Playground
            </h1>
          </div>

          {/* Tabs */}
          <div className="mb-6 border-b border-gray-200">
            <div className="flex gap-4">
              <button
                onClick={() => setActiveTab('search')}
                className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'search'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Search
              </button>
              <button
                onClick={() => setActiveTab('extract')}
                className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'extract'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Extract
              </button>
              <button
                onClick={() => setActiveTab('crawl')}
                className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'crawl'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Crawl
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Column - Form */}
            <div className="space-y-6">
              {/* API Key */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  API key
                </label>
                <select
                  value={selectedKey}
                  onChange={(e) => setSelectedKey(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {apiKeys.length === 0 ? (
                    <option value="">No API keys available</option>
                  ) : (
                    apiKeys.map((key) => (
                      <option key={key.id} value={key.id}>
                        {key.name}
                      </option>
                    ))
                  )}
                </select>
              </div>

              {/* Query */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Query <span className="text-red-500 text-xs">required</span>
                </label>
                <textarea
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="What are the latest updates with Nvidia?"
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y"
                />
              </div>

              {/* Include Answer */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Include answer{' '}
                  <span className="text-gray-400 text-xs">(i)</span>
                </label>
                <select
                  value={includeAnswer}
                  onChange={(e) => setIncludeAnswer(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="none">none</option>
                  <option value="basic">basic</option>
                  <option value="advanced">advanced</option>
                </select>
              </div>

              {/* Try Example Button */}
              <button
                onClick={handleTryExample}
                className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
              >
                <SparkleIcon className="w-4 h-4" />
                Try an example
              </button>

              {/* Send Request Button */}
              <button className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
                Send Request
              </button>

              {/* Additional Fields */}
              <div className="border-t border-gray-200 pt-4">
                <button
                  onClick={() => setShowAdditionalFields(!showAdditionalFields)}
                  className="flex items-center gap-2 text-sm text-gray-700 hover:text-gray-900"
                >
                  <span
                    className={`transform transition-transform ${
                      showAdditionalFields ? 'rotate-90' : ''
                    }`}
                  >
                    ▶
                  </span>
                  Additional fields
                </button>
                {showAdditionalFields && (
                  <div className="mt-4 space-y-4 p-4 bg-gray-50 rounded-md">
                    <p className="text-sm text-gray-600">
                      Additional configuration options will appear here
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column - Code */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-gray-900">Code</h3>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setViewMode('response')}
                    className={`px-3 py-1 text-xs rounded ${
                      viewMode === 'response'
                        ? 'bg-gray-100 text-gray-900'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    Response
                  </button>
                  <button
                    onClick={() => setViewMode('code')}
                    className={`px-3 py-1 text-xs rounded flex items-center gap-1 ${
                      viewMode === 'code'
                        ? 'bg-gray-100 text-gray-900'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <CodeIcon className="w-3 h-3" />
                    Code
                  </button>
                </div>
              </div>

              {viewMode === 'code' && (
                <>
                  {/* Language Tabs */}
                  <div className="flex gap-2 mb-4 border-b border-gray-200">
                    <button
                      onClick={() => setCodeLanguage('python')}
                      className={`px-3 py-2 text-xs font-medium border-b-2 transition-colors ${
                        codeLanguage === 'python'
                          ? 'border-blue-600 text-blue-600'
                          : 'border-transparent text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      Python
                    </button>
                    <button
                      onClick={() => setCodeLanguage('javascript')}
                      className={`px-3 py-2 text-xs font-medium border-b-2 transition-colors ${
                        codeLanguage === 'javascript'
                          ? 'border-blue-600 text-blue-600'
                          : 'border-transparent text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      JavaScript
                    </button>
                    <button
                      onClick={() => setCodeLanguage('shell')}
                      className={`px-3 py-2 text-xs font-medium border-b-2 transition-colors ${
                        codeLanguage === 'shell'
                          ? 'border-blue-600 text-blue-600'
                          : 'border-transparent text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      Shell
                    </button>
                  </div>

                  {/* Code Editor */}
                  <div className="relative">
                    <pre className="bg-gray-900 text-gray-100 p-4 rounded-md text-sm font-mono overflow-x-auto">
                      <code>{getCodeSnippet()}</code>
                    </pre>
                    <button
                      onClick={() => copyToClipboard(getCodeSnippet())}
                      className="absolute top-2 right-2 p-2 bg-gray-800 text-gray-300 rounded hover:bg-gray-700 transition-colors"
                      title="Copy code"
                    >
                      <CopyIcon className="w-4 h-4" />
                    </button>
                  </div>
                </>
              )}

              {viewMode === 'response' && (
                <div className="bg-gray-50 p-4 rounded-md">
                  <p className="text-sm text-gray-600">
                    Response will appear here after sending a request
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Toast Notification */}
      {showToast && (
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
            <span className="font-medium">Code copied to clipboard!</span>
          </div>
        </div>
      )}
    </div>
  )
}
