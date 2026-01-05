import { useState, useEffect } from 'react'
import { Monitor, Smartphone, Laptop, Settings } from 'lucide-react'
import { useTheme } from '../contexts/ThemeContext'

const SystemSync = () => {
  const { theme, systemTheme, actualTheme } = useTheme()
  const [isListening, setIsListening] = useState(false)
  const [lastChange, setLastChange] = useState<Date | null>(null)

  useEffect(() => {
    if (theme === 'system') {
      setIsListening(true)
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
      
      const handleChange = () => {
        setLastChange(new Date())
      }

      mediaQuery.addEventListener('change', handleChange)
      return () => {
        mediaQuery.removeEventListener('change', handleChange)
        setIsListening(false)
      }
    } else {
      setIsListening(false)
    }
  }, [theme])

  const simulateSystemChange = () => {
    // This would simulate a system theme change for demo purposes
    const event = new Event('change')
    window.matchMedia('(prefers-color-scheme: dark)').dispatchEvent(event)
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm animate-slide-up">
      <div className="flex items-center gap-3 mb-6">
        <Monitor className="w-6 h-6 text-blue-600 dark:text-blue-400" />
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          System Synchronization
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Detection Status
            </h3>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-400">System Theme:</span>
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${systemTheme === 'dark' ? 'bg-gray-800' : 'bg-yellow-400'}`}></div>
                  <span className="font-medium text-gray-900 dark:text-white capitalize">
                    {systemTheme}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-400">Auto-Sync:</span>
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${isListening ? 'bg-green-500 animate-glow' : 'bg-gray-400'}`}></div>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {isListening ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-400">Applied Theme:</span>
                <span className="font-medium text-gray-900 dark:text-white capitalize">
                  {actualTheme}
                </span>
              </div>
              
              {lastChange && (
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Last Change:</span>
                  <span className="font-medium text-gray-900 dark:text-white text-sm">
                    {lastChange.toLocaleTimeString()}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
            <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">
              How System Sync Works
            </h4>
            <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
              <li>• Detects your OS theme preference</li>
              <li>• Automatically switches when system changes</li>
              <li>• Respects user accessibility settings</li>
              <li>• Works across all modern browsers</li>
            </ul>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
              Device Compatibility
            </h3>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Laptop className="w-5 h-5 text-green-600" />
                <div className="flex-1">
                  <div className="font-medium text-gray-900 dark:text-white">Desktop</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Windows, macOS, Linux</div>
                </div>
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              </div>
              
              <div className="flex items-center gap-3">
                <Smartphone className="w-5 h-5 text-green-600" />
                <div className="flex-1">
                  <div className="font-medium text-gray-900 dark:text-white">Mobile</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">iOS, Android</div>
                </div>
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              </div>
              
              <div className="flex items-center gap-3">
                <Monitor className="w-5 h-5 text-green-600" />
                <div className="flex-1">
                  <div className="font-medium text-gray-900 dark:text-white">Browsers</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Chrome, Firefox, Safari, Edge</div>
                </div>
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg p-4 border border-purple-200 dark:border-purple-800">
            <h4 className="font-medium text-purple-900 dark:text-purple-100 mb-2">
              Performance Benefits
            </h4>
            <ul className="text-sm text-purple-800 dark:text-purple-200 space-y-1">
              <li>• Reduces eye strain in low light</li>
              <li>• Saves battery on OLED displays</li>
              <li>• Improves accessibility compliance</li>
              <li>• Seamless user experience</li>
            </ul>
          </div>
        </div>
      </div>

      {theme === 'system' && (
        <div className="mt-6 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
          <div className="flex items-center gap-2 text-green-800 dark:text-green-200">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="font-medium">System sync is active</span>
          </div>
          <p className="text-sm text-green-700 dark:text-green-300 mt-1">
            Theme will automatically update when you change your system preference
          </p>
        </div>
      )}
    </div>
  )
}

export default SystemSync