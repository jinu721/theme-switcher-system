import { Sun, Moon, Monitor, Palette } from 'lucide-react'
import { useTheme } from '../contexts/ThemeContext'

const ThemeControls = () => {
  const { theme, setTheme, systemTheme, customThemes } = useTheme()

  const themeOptions = [
    { id: 'light', label: 'Light', icon: Sun, description: 'Clean and bright' },
    { id: 'dark', label: 'Dark', icon: Moon, description: 'Easy on the eyes' },
    { id: 'system', label: 'System', icon: Monitor, description: 'Follow system preference' },
    { id: 'blue', label: 'Ocean', icon: Palette, description: 'Cool blue tones' },
    { id: 'green', label: 'Forest', icon: Palette, description: 'Natural green' },
    { id: 'purple', label: 'Cosmic', icon: Palette, description: 'Deep purple' },
    { id: 'orange', label: 'Sunset', icon: Palette, description: 'Warm orange' }
  ]

  return (
    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm mb-8 animate-bounce-in">
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Palette className="w-5 h-5 text-primary-600" />
            Theme Selection
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {themeOptions.map((option) => {
              const IconComponent = option.icon
              const isActive = theme === option.id
              
              return (
                <button
                  key={option.id}
                  onClick={() => setTheme(option.id as any)}
                  className={`group relative p-4 rounded-lg border-2 transition-all duration-200 hover:scale-105 ${
                    isActive
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 shadow-lg'
                      : 'border-gray-200 dark:border-gray-600 hover:border-primary-300 dark:hover:border-primary-600'
                  }`}
                >
                  <div className="flex flex-col items-center space-y-2">
                    <IconComponent 
                      className={`w-6 h-6 ${
                        isActive 
                          ? 'text-primary-600 dark:text-primary-400' 
                          : 'text-gray-600 dark:text-gray-400 group-hover:text-primary-500'
                      }`} 
                    />
                    <span className={`text-sm font-medium ${
                      isActive 
                        ? 'text-primary-700 dark:text-primary-300' 
                        : 'text-gray-700 dark:text-gray-300'
                    }`}>
                      {option.label}
                    </span>
                  </div>
                  
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 text-xs px-2 py-1 rounded whitespace-nowrap">
                      {option.description}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {customThemes.length > 0 && (
            <div className="mt-4">
              <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Custom Themes</h3>
              <div className="flex gap-2 flex-wrap">
                {customThemes.map((customTheme) => (
                  <button
                    key={customTheme.id}
                    onClick={() => setTheme(customTheme.id as any)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      theme === customTheme.id
                        ? 'bg-primary-500 text-white shadow-lg'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    {customTheme.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="lg:w-64">
          <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
              Current Status
            </h3>
            
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Active Theme:</span>
                <span className="font-medium text-gray-900 dark:text-white capitalize">
                  {theme}
                </span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">System Preference:</span>
                <span className="font-medium text-gray-900 dark:text-white capitalize">
                  {systemTheme}
                </span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Applied Mode:</span>
                <span className="font-medium text-gray-900 dark:text-white capitalize">
                  {theme === 'system' ? systemTheme : (theme === 'light' || theme === 'dark' ? theme : 'light')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ThemeControls