import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)
  const [currentTheme, setCurrentTheme] = useState('light')

  const toggleTheme = () => {
    setCurrentTheme(currentTheme === 'light' ? 'dark' : 'light')
  }

  return (
    <div className={`min-h-screen transition-all duration-300 ${
      currentTheme === 'dark'
        ? 'bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 text-white'
        : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 text-gray-900'
    }`}>
      {/* Navigation */}
      <nav className="relative z-10 p-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">WS</span>
            </div>
            <span className="text-xl font-bold">WebStarter</span>
          </div>
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-full transition-all duration-200 ${
              currentTheme === 'dark'
                ? 'bg-gray-800 hover:bg-gray-700 text-yellow-400'
                : 'bg-white hover:bg-gray-50 text-gray-600 shadow-lg'
            }`}
          >
            {currentTheme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <header className="text-center mb-20">
          <div className="relative">
            <h1 className="text-7xl md:text-8xl font-extrabold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              WebStarter
            </h1>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 blur-3xl -z-10"></div>
          </div>
          <p className={`text-xl md:text-2xl mb-8 max-w-3xl mx-auto ${
            currentTheme === 'dark' ? 'text-gray-300' : 'text-gray-600'
          }`}>
            The ultimate modern web development starter template
          </p>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {[
              { icon: '⚡', text: 'Vite 7.1', color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' },
              { icon: '⚛️', text: 'React 19', color: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-200' },
              { icon: '🎨', text: 'Tailwind 4.1', color: 'bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200' },
              { icon: '🔷', text: 'TypeScript', color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' },
              { icon: '📦', text: 'ESLint', color: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200' },
            ].map((tech, index) => (
              <span key={index} className={`px-4 py-2 rounded-full text-sm font-semibold ${tech.color} border border-opacity-20`}>
                {tech.icon} {tech.text}
              </span>
            ))}
          </div>
        </header>

        <main className="max-w-6xl mx-auto space-y-16">
          {/* Interactive Demo */}
          <section className={`${
            currentTheme === 'dark' ? 'bg-gray-800/50' : 'bg-white'
          } backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-opacity-20`}>
            <div className="text-center">
              <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Try It Out
              </h2>
              <p className={`text-lg mb-8 ${currentTheme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                Click the button below to test React state management and hot reloading
              </p>

              <div className="flex justify-center items-center space-x-8">
                <button
                  onClick={() => setCount(count - 1)}
                  className="w-16 h-16 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white rounded-full text-2xl font-bold transition-all duration-200 transform hover:scale-110 shadow-lg"
                >
                  -
                </button>

                <div className={`text-6xl font-bold min-w-32 text-center ${
                  currentTheme === 'dark' ? 'text-white' : 'text-gray-900'
                }`}>
                  {count}
                </div>

                <button
                  onClick={() => setCount(count + 1)}
                  className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white rounded-full text-2xl font-bold transition-all duration-200 transform hover:scale-110 shadow-lg"
                >
                  +
                </button>
              </div>

              <p className={`text-sm mt-4 ${currentTheme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                State management • Hot reload • Interactive components
              </p>
            </div>
          </section>

          {/* Features Grid */}
          <section>
            <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Why WebStarter?
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: '🚀',
                  title: 'Lightning Fast',
                  description: 'Vite provides instant server start and blazing-fast hot module replacement for the best developer experience.',
                  gradient: 'from-orange-500 to-red-500'
                },
                {
                  icon: '🎯',
                  title: 'Production Ready',
                  description: 'Optimized build process, code splitting, and modern bundling out of the box.',
                  gradient: 'from-green-500 to-emerald-500'
                },
                {
                  icon: '🎨',
                  title: 'Beautiful Design',
                  description: 'Tailwind CSS v4 with utility-first approach and modern design system.',
                  gradient: 'from-blue-500 to-cyan-500'
                },
                {
                  icon: '🔧',
                  title: 'Developer Experience',
                  description: 'TypeScript support, ESLint configuration, and modern tooling setup.',
                  gradient: 'from-purple-500 to-pink-500'
                },
                {
                  icon: '📱',
                  title: 'Responsive',
                  description: 'Mobile-first design with responsive utilities and dark mode support.',
                  gradient: 'from-teal-500 to-blue-500'
                },
                {
                  icon: '⚡',
                  title: 'Modern Stack',
                  description: 'Latest versions of React 19, Vite 7, and Tailwind CSS 4.1.',
                  gradient: 'from-yellow-500 to-orange-500'
                }
              ].map((feature, index) => (
                <div key={index} className={`group ${
                  currentTheme === 'dark' ? 'bg-gray-800/50 hover:bg-gray-800/70' : 'bg-white hover:bg-gray-50'
                } rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-opacity-20`}>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${feature.gradient} flex items-center justify-center text-white text-xl mb-4 group-hover:scale-110 transition-transform duration-200`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className={`${currentTheme === 'dark' ? 'text-gray-300' : 'text-gray-600'} text-sm leading-relaxed`}>
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Code Examples */}
          <section className={`${
            currentTheme === 'dark' ? 'bg-gray-800/50' : 'bg-white'
          } backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-opacity-20`}>
            <h2 className="text-4xl font-bold text-center mb-8 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Quick Start
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-semibold mb-4 flex items-center">
                  <span className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center text-white font-bold mr-3">
                    1
                  </span>
                  Development Server
                </h3>
                <div className="bg-gray-900 rounded-xl p-4 mb-4">
                  <code className="text-green-400 text-sm">
                    npm run dev
                  </code>
                </div>
                <p className={`${currentTheme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                  Start the development server with hot reload and instant updates.
                </p>
              </div>

      <div>
                <h3 className="text-2xl font-semibold mb-4 flex items-center">
                  <span className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center text-white font-bold mr-3">
                    2
                  </span>
                  Build for Production
                </h3>
                <div className="bg-gray-900 rounded-xl p-4 mb-4">
                  <code className="text-blue-400 text-sm">
                    npm run build
                  </code>
                </div>
                <p className={`${currentTheme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                  Create an optimized production build with code splitting and minification.
                </p>
              </div>
      </div>
          </section>

          {/* Component Showcase */}
          <section>
            <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
              Component Examples
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className={`${
                currentTheme === 'dark' ? 'bg-gray-800/50' : 'bg-white'
              } rounded-xl p-6 shadow-lg border border-opacity-20`}>
                <h4 className="font-semibold mb-3">Button Variants</h4>
                <div className="space-y-2">
                  <button className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors">
                    Primary
                  </button>
                  <button className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg transition-colors">
                    Secondary
                  </button>
                  <button className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors">
                    Success
        </button>
                </div>
              </div>

              <div className={`${
                currentTheme === 'dark' ? 'bg-gray-800/50' : 'bg-white'
              } rounded-xl p-6 shadow-lg border border-opacity-20`}>
                <h4 className="font-semibold mb-3">Form Elements</h4>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Input field"
                    className={`w-full px-3 py-2 rounded-lg border ${
                      currentTheme === 'dark'
                        ? 'bg-gray-700 border-gray-600 text-white'
                        : 'bg-white border-gray-300'
                    }`}
                  />
                  <select className={`w-full px-3 py-2 rounded-lg border ${
                    currentTheme === 'dark'
                      ? 'bg-gray-700 border-gray-600 text-white'
                      : 'bg-white border-gray-300'
                  }`}>
                    <option>Select option</option>
                    <option>Option 1</option>
                    <option>Option 2</option>
                  </select>
                </div>
              </div>

              <div className={`${
                currentTheme === 'dark' ? 'bg-gray-800/50' : 'bg-white'
              } rounded-xl p-6 shadow-lg border border-opacity-20`}>
                <h4 className="font-semibold mb-3">Cards & Layout</h4>
                <div className="space-y-2">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-3 rounded-lg text-sm">
                    Gradient Card
                  </div>
                  <div className={`p-3 rounded-lg text-sm ${
                    currentTheme === 'dark' ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700'
                  }`}>
                    Neutral Card
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className={`text-center mt-20 pt-8 border-t ${
          currentTheme === 'dark' ? 'border-gray-700 text-gray-400' : 'border-gray-200 text-gray-600'
        }`}>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg mb-4">
              Built with ❤️ using modern web technologies
            </p>
            <div className="flex justify-center space-x-6 text-sm">
              <span>⚡ Vite 7.1.3</span>
              <span>⚛️ React 19.1.1</span>
              <span>🎨 Tailwind CSS 4.1.12</span>
              <span>🔷 TypeScript 5.8.3</span>
            </div>
            <p className="text-xs mt-4 opacity-75">
              Ready for production • Mobile responsive • Dark mode enabled
            </p>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default App
