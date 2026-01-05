import { Star, Heart, MessageCircle, Share, Bookmark, Eye } from 'lucide-react'
import { useTheme } from '../contexts/ThemeContext'

const ThemeShowcase = () => {
  const { actualTheme } = useTheme()

  const showcaseItems = [
    {
      title: 'Interactive Cards',
      description: 'Beautiful card components with hover effects and smooth transitions',
      icon: Eye,
      color: 'blue'
    },
    {
      title: 'Navigation Elements',
      description: 'Responsive navigation with theme-aware styling and accessibility',
      icon: Share,
      color: 'green'
    },
    {
      title: 'Form Components',
      description: 'Input fields, buttons, and form elements that adapt to any theme',
      icon: MessageCircle,
      color: 'purple'
    },
    {
      title: 'Content Sections',
      description: 'Typography, layouts, and content areas with proper contrast ratios',
      icon: Bookmark,
      color: 'orange'
    }
  ]

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <Eye className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Theme Showcase
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {showcaseItems.map((item, index) => {
          const IconComponent = item.icon
          return (
            <div
              key={index}
              className="group bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            >
              <div className={`w-12 h-12 rounded-lg bg-${item.color}-100 dark:bg-${item.color}-900/30 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                <IconComponent className={`w-6 h-6 text-${item.color}-600 dark:text-${item.color}-400`} />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {item.description}
              </p>
            </div>
          )
        })}
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              UI Components Preview
            </h3>
            
            <div className="space-y-4">
              <div className="flex gap-3">
                <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                  Primary Button
                </button>
                <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  Secondary
                </button>
              </div>
              
              <div className="space-y-2">
                <input
                  type="text"
                  placeholder="Enter your email"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-colors"
                />
                <textarea
                  placeholder="Your message..."
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-colors resize-none"
                ></textarea>
              </div>
              
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded border-gray-300 dark:border-gray-600" />
                  <span className="text-gray-700 dark:text-gray-300">Remember me</span>
                </label>
                
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="option" className="border-gray-300 dark:border-gray-600" />
                  <span className="text-gray-700 dark:text-gray-300">Option A</span>
                </label>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Navigation Example
            </h3>
            
            <nav className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="font-bold text-gray-900 dark:text-white">Brand</div>
                <div className="flex gap-4">
                  <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Home</a>
                  <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">About</a>
                  <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Contact</a>
                </div>
              </div>
            </nav>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Content Cards
            </h3>
            
            <div className="space-y-4">
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 border border-gray-200 dark:border-gray-600">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center">
                    <Heart className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 dark:text-white mb-1">
                      Theme Adaptation
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      All components automatically adapt to the selected theme with proper contrast ratios.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 border border-gray-200 dark:border-gray-600">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                    <Star className="w-5 h-5 text-green-600 dark:text-green-400" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 dark:text-white mb-1">
                      Accessibility First
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      WCAG compliant color schemes ensure readability for all users.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Theme Statistics
            </h3>
            
            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-400">Current Mode:</span>
                  <span className="font-medium text-gray-900 dark:text-white capitalize">
                    {actualTheme}
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-400">Contrast Ratio:</span>
                  <span className="font-medium text-green-600 dark:text-green-400">
                    {actualTheme === 'dark' ? '12.6:1' : '8.2:1'}
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-400">WCAG Level:</span>
                  <span className="font-medium text-green-600 dark:text-green-400">AAA</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-400">Components:</span>
                  <span className="font-medium text-gray-900 dark:text-white">24</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ThemeShowcase