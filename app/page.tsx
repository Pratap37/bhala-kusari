import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-blue-400 via-purple-500 via-pink-500 to-orange-400 text-white text-center py-2 px-4">
        <a href="#" className="text-sm font-medium hover:underline">
          Get Bhala Kusari Certified! Share Your Badge & Earn Free Credits
        </a>
      </div>

      {/* Navigation Bar */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-orange-500 rounded flex items-center justify-center">
              <div className="w-4 h-4 border-2 border-white border-t-0 border-r-0 transform rotate-45"></div>
            </div>
            <span className="text-xl font-semibold text-gray-900">
              bhala kusari
            </span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#"
              className="text-sm text-gray-700 hover:text-gray-900 transition-colors"
            >
              Features
            </a>
            <a
              href="#"
              className="text-sm text-gray-700 hover:text-gray-900 transition-colors"
            >
              Use Cases
            </a>
            <a
              href="#"
              className="text-sm text-gray-700 hover:text-gray-900 transition-colors"
            >
              Benchmarks
            </a>
            <a
              href="#"
              className="text-sm text-gray-700 hover:text-gray-900 transition-colors"
            >
              Pricing
            </a>
            <a
              href="#"
              className="text-sm text-gray-700 hover:text-gray-900 transition-colors"
            >
              Enterprise
            </a>
            <a
              href="#"
              className="text-sm text-gray-700 hover:text-gray-900 transition-colors"
            >
              Careers
            </a>
            <a
              href="#"
              className="text-sm text-gray-700 hover:text-gray-900 transition-colors"
            >
              Blog
            </a>
            <a
              href="#"
              className="text-sm text-gray-700 hover:text-gray-900 transition-colors"
            >
              Docs
            </a>
          </div>

          {/* Status and Actions */}
          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Operational</span>
            </div>
            <button className="px-4 py-2 text-sm font-medium text-gray-900 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
              Log In
            </button>
            <button className="px-4 py-2 text-sm font-medium text-gray-900 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Sign Up
            </button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-6 py-20 md:py-32">
        {/* Background Grid Pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              'linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        ></div>

        {/* Abstract 3D Wireframe Graphic */}
        <div className="absolute right-0 top-20 md:top-10 w-96 h-96 opacity-20 pointer-events-none">
          <svg
            viewBox="0 0 400 400"
            className="w-full h-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Wireframe cube-like structure */}
            <path
              d="M200 50 L350 150 L350 300 L200 400 L50 300 L50 150 Z"
              stroke="#3B82F6"
              strokeWidth="2"
              fill="none"
            />
            <path d="M200 50 L200 200" stroke="#EF4444" strokeWidth="2" />
            <path d="M350 150 L200 200" stroke="#F59E0B" strokeWidth="2" />
            <path d="M50 150 L200 200" stroke="#10B981" strokeWidth="2" />
            <path d="M200 200 L200 400" stroke="#8B5CF6" strokeWidth="2" />
            <path d="M350 300 L200 400" stroke="#EC4899" strokeWidth="2" />
            <path d="M50 300 L200 400" stroke="#06B6D4" strokeWidth="2" />
          </svg>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-3xl">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6">
            Connect Your Agent to the Web
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
            Powering the Internet of Agents with fast, secure and reliable web
            access APIs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-6 py-3 text-base font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors">
              Talk to an Expert
            </button>
            <Link
              href="/dashboards"
              className="px-6 py-3 text-base font-medium text-gray-900 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-center"
            >
              Go to Playground
            </Link>
          </div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-gray-600 mb-12 text-lg">
            Trusted by 800k+ developers around the world
          </p>
          <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-6 gap-8 items-center justify-items-center">
            {/* Company Logos - Using text placeholders styled as logos */}
            <div className="text-gray-400 font-semibold text-lg">cohere</div>
            <div className="text-gray-400 font-semibold text-lg">MongoDB.</div>
            <div className="text-gray-400 font-semibold text-lg">groq™</div>
            <div className="text-gray-400 font-semibold text-lg">Ironclad</div>
            <div className="text-gray-400 font-semibold text-lg">
              .monday.com
            </div>
            <div className="text-gray-400 font-semibold text-lg">IBM</div>
            <div className="text-gray-400 font-semibold text-lg">WRITER</div>
            <div className="text-gray-400 font-semibold text-lg">melio</div>
            <div className="text-gray-400 font-semibold text-lg">JETBRAINS</div>
            <div className="text-gray-400 font-semibold text-lg">LangChain</div>
            <div className="text-gray-400 font-semibold text-lg">aws</div>
          </div>
        </div>
      </section>
    </div>
  )
}
