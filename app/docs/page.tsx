'use client'

import { useState } from 'react'
import Link from 'next/link'

// Icon Components
function SearchIcon({ className }: { className?: string }) {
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
        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
      />
    </svg>
  )
}

function SunIcon({ className }: { className?: string }) {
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
        d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
      />
    </svg>
  )
}

function ArrowRightIcon({ className }: { className?: string }) {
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
        d="M13 7l5 5m0 0l-5 5m5-5H6"
      />
    </svg>
  )
}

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

export default function DocsPage() {
  const [searchQuery, setSearchQuery] = useState('')

  const docCards = [
    {
      title: 'Quickstart',
      description: 'Start searching with Bhala Kusari in minutes',
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 7l5 5m0 0l-5 5m5-5H6"
          />
        </svg>
      ),
      href: '#',
    },
    {
      title: 'API Reference',
      description: "Start using Bhala Kusari's powerful APIs",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
          />
        </svg>
      ),
      href: '#',
    },
    {
      title: 'API Credits Overview',
      description: 'Learn how to get and manage your Bhala Kusari API Credits',
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
          />
        </svg>
      ),
      href: '#',
    },
    {
      title: 'Rate Limits',
      description:
        "Learn about Bhala Kusari's API rate limits for both development and production environments",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      href: '#',
    },
    {
      title: 'Python',
      description: (
        <>
          Get started with our Python SDK,{' '}
          <span className="underline">bhala-kusari-python</span>
        </>
      ),
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <path d="M9.585 11.692h4.328s2.432.039 1.96-2.369c-.472-2.368-2.626-2.34-2.626-2.34h-3.638v4.709zm-1.673-5.03h5.765s3.017.052 2.936 3.369c-.08 3.316-2.936 3.316-2.936 3.316h-5.765V6.662zm-5.753 12.219h9.18s3.882.121 3.73-4.328c-.151-4.47-3.73-4.209-3.73-4.209H2.159v8.537zm-2.075-9.825h11.236s4.709.187 4.628 4.591c-.08 4.404-4.628 4.483-4.628 4.483H.084V9.056zm15.33 4.099c.151 2.625-1.422 2.467-1.422 2.467h-1.381v1.125h2.625s3.017.08 3.017-2.817c0-2.896-2.704-2.896-2.704-2.896h-1.381v1.125h1.846zm-1.846-2.896h-1.381v1.125h1.381s1.504-.039 1.504 1.49c0 1.528-1.504 1.567-1.504 1.567h-1.381v1.125h1.846s2.625.08 2.625-2.817c0-2.896-2.625-2.896-2.625-2.896zm-3.017-1.125h-1.381s-3.017-.08-3.017 2.817c0 2.896 2.704 2.896 2.704 2.896h1.381v-1.125h-1.846s-1.504.039-1.504-1.49c0-1.528 1.504-1.567 1.504-1.567h1.846V9.134zm-3.017 1.125h-1.381v1.125h1.381v1.125h-1.381s-1.504-.039-1.504-1.49c0-1.528 1.504-1.567 1.504-1.567h1.504v-1.125h-1.381zm-1.504 4.328h5.765v-1.125h-5.765v1.125zm9.18-4.328h-1.381v1.125h1.381v1.125h-1.381s-1.504-.039-1.504-1.49c0-1.528 1.504-1.567 1.504-1.567h1.504v-1.125h-1.381zm-1.504 4.328h5.765v-1.125h-5.765v1.125z" />
        </svg>
      ),
      href: '#',
    },
    {
      title: 'Playground',
      description:
        "Explore Bhala Kusari's APIs with our interactive playground",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      href: '/playground',
      external: true,
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-orange-500 rounded flex items-center justify-center">
                <div className="w-4 h-4 border-2 border-white border-t-0 border-r-0 transform rotate-45"></div>
              </div>
              <span className="text-xl font-semibold text-gray-900">
                bhala kusari
              </span>
            </Link>

            {/* Navigation Links */}
            <nav className="hidden md:flex items-center gap-6">
              <Link
                href="/"
                className="text-sm text-gray-700 hover:text-gray-900 border-b-2 border-yellow-400 pb-1"
              >
                Home
              </Link>
              <Link
                href="/docs"
                className="text-sm text-gray-700 hover:text-gray-900"
              >
                Documentation
              </Link>
              <a href="#" className="text-sm text-gray-700 hover:text-gray-900">
                SDKs
              </a>
              <a href="#" className="text-sm text-gray-700 hover:text-gray-900">
                Examples
              </a>
              <a href="#" className="text-sm text-gray-700 hover:text-gray-900">
                FAQ
              </a>
              <a href="#" className="text-sm text-gray-700 hover:text-gray-900">
                Changelog
              </a>
            </nav>

            {/* Search Bar */}
            <div className="hidden lg:flex items-center gap-2 flex-1 max-w-md mx-8">
              <div className="relative flex-1">
                <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-20 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-gray-400">
                  Ctrl K
                </span>
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="text-sm text-gray-700 hover:text-gray-900 hidden md:block"
              >
                Support
              </a>
              <Link
                href="/dashboards"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium flex items-center gap-1"
              >
                Get an API key
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
              <button className="p-2 text-gray-600 hover:text-gray-900">
                <SunIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Explore our docs
          </h1>
          <p className="text-xl text-gray-600">
            Your journey to state-of-the-art web search starts right here.
          </p>
        </div>

        {/* Documentation Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {docCards.map((card, index) => (
            <Link
              key={index}
              href={card.href}
              className="group relative bg-white border border-gray-200 rounded-lg p-6 hover:border-blue-500 hover:shadow-lg transition-all"
            >
              {card.external && (
                <ExternalLinkIcon className="absolute top-4 right-4 w-4 h-4 text-gray-400 group-hover:text-blue-600" />
              )}
              <div className="text-blue-600 mb-4">{card.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {card.title}
              </h3>
              <p className="text-sm text-gray-600">
                {typeof card.description === 'string'
                  ? card.description
                  : card.description}
              </p>
            </Link>
          ))}
        </div>
      </main>
    </div>
  )
}
