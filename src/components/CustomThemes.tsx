import { useState } from 'react'
import { Plus, Trash2, Palette, Save, X } from 'lucide-react'
import { useTheme } from '../contexts/ThemeContext'

const CustomThemes = () => {
  const { customThemes, addCustomTheme, removeCustomTheme, setTheme } = useTheme()
  const [isCreating, setIsCreating] = useState(false)
  const [newTheme, setNewTheme] = useState({
    name: '',
    colors: {
      primary: '#3B82F6',
      secondary: '#8B5CF6',
      background: '#FFFFFF',
      surface: '#F8FAFC',
      text: '#1F2937'
    }
  })

  const handleCreateTheme = () => {
    if (newTheme.name.trim()) {
      const theme = {
        id: `custom-${Date.now()}`,
        name: newTheme.name,
        colors: newTheme.colors
      }
      addCustomTheme(theme)
      setNewTheme({
        name: '',
        colors: {
          primary: '#3B82F6',
          secondary: '#8B5CF6',
          background: '#FFFFFF',
          surface: '#F8FAFC',
          text: '#1F2937'
        }
      })
      setIsCreating(false)
    }
  }

  const presetColorSchemes = [
    {
      name: 'Ocean Breeze',
      colors: {
        primary: '#0EA5E9',
        secondary: '#06B6D4',
        background: '#F0F9FF',
        surface: '#E0F2FE',
        text: '#0C4A6E'
      }
    },
    {
      name: 'Forest Green',
      colors: {
        primary: '#059669',
        secondary: '#10B981',
        background: '#F0FDF4',
        surface: '#DCFCE7',
        text: '#064E3B'
      }
    },
    {
      name: 'Sunset Orange',
      colors: {
        primary: '#EA580C',
        secondary: '#F97316',
        background: '#FFF7ED',
        surface: '#FFEDD5',
        text: '#9A3412'
      }
    },
    {
      name: 'Royal Purple',
      colors: {
        primary: '#7C3AED',
        secondary: '#A855F7',
        background: '#FAF5FF',
        surface: '#F3E8FF',
        text: '#581C87'
      }
    }
  ]

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm animate-slide-up">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Palette className="w-6 h-6 text-purple-600 dark:text-purple-400" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Custom Themes
          </h2>
        </div>
        
        <button
          onClick={() => setIsCreating(true)}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
        >
          <Plus size={16} />
          Create Theme
        </button>
      </div>

      {isCreating && (
        <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-6 mb-6 border border-gray-200 dark:border-gray-600">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Create New Theme
            </h3>
            <button
              onClick={() => setIsCreating(false)}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              <X size={20} />
            </button>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Theme Name
                </label>
                <input
                  type="text"
                  value={newTheme.name}
                  onChange={(e) => setNewTheme(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Enter theme name"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Primary Color
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={newTheme.colors.primary}
                      onChange={(e) => setNewTheme(prev => ({
                        ...prev,
                        colors: { ...prev.colors, primary: e.target.value }
                      }))}
                      className="w-12 h-10 rounded border border-gray-300 dark:border-gray-600"
                    />
                    <input
                      type="text"
                      value={newTheme.colors.primary}
                      onChange={(e) => setNewTheme(prev => ({
                        ...prev,
                        colors: { ...prev.colors, primary: e.target.value }
                      }))}
                      className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white font-mono text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Secondary Color
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={newTheme.colors.secondary}
                      onChange={(e) => setNewTheme(prev => ({
                        ...prev,
                        colors: { ...prev.colors, secondary: e.target.value }
                      }))}
                      className="w-12 h-10 rounded border border-gray-300 dark:border-gray-600"
                    />
                    <input
                      type="text"
                      value={newTheme.colors.secondary}
                      onChange={(e) => setNewTheme(prev => ({
                        ...prev,
                        colors: { ...prev.colors, secondary: e.target.value }
                      }))}
                      className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white font-mono text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Background
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={newTheme.colors.background}
                      onChange={(e) => setNewTheme(prev => ({
                        ...prev,
                        colors: { ...prev.colors, background: e.target.value }
                      }))}
                      className="w-12 h-10 rounded border border-gray-300 dark:border-gray-600"
                    />
                    <input
                      type="text"
                      value={newTheme.colors.background}
                      onChange={(e) => setNewTheme(prev => ({
                        ...prev,
                        colors: { ...prev.colors, background: e.target.value }
                      }))}
                      className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white font-mono text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Text Color
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={newTheme.colors.text}
                      onChange={(e) => setNewTheme(prev => ({
                        ...prev,
                        colors: { ...prev.colors, text: e.target.value }
                      }))}
                      className="w-12 h-10 rounded border border-gray-300 dark:border-gray-600"
                    />
                    <input
                      type="text"
                      value={newTheme.colors.text}
                      onChange={(e) => setNewTheme(prev => ({
                        ...prev,
                        colors: { ...prev.colors, text: e.target.value }
                      }))}
                      className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white font-mono text-sm"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Quick Presets
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {presetColorSchemes.map((preset, index) => (
                    <button
                      key={index}
                      onClick={() => setNewTheme(prev => ({ ...prev, colors: preset.colors }))}
                      className="text-left p-2 rounded border border-gray-200 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <div 
                          className="w-4 h-4 rounded"
                          style={{ backgroundColor: preset.colors.primary }}
                        ></div>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {preset.name}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleCreateTheme}
                  disabled={!newTheme.name.trim()}
                  className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Save size={16} />
                  Save Theme
                </button>
                <button
                  onClick={() => setIsCreating(false)}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium text-gray-900 dark:text-white">Preview</h4>
              <div 
                className="rounded-lg p-4 border"
                style={{ 
                  backgroundColor: newTheme.colors.background,
                  borderColor: newTheme.colors.primary + '40',
                  color: newTheme.colors.text
                }}
              >
                <h5 className="font-semibold mb-2" style={{ color: newTheme.colors.primary }}>
                  Sample Content
                </h5>
                <p className="text-sm mb-3">
                  This is how your custom theme will look with text content and various elements.
                </p>
                <div className="flex gap-2">
                  <button 
                    className="px-3 py-1 rounded text-white text-sm"
                    style={{ backgroundColor: newTheme.colors.primary }}
                  >
                    Primary
                  </button>
                  <button 
                    className="px-3 py-1 rounded text-white text-sm"
                    style={{ backgroundColor: newTheme.colors.secondary }}
                  >
                    Secondary
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {customThemes.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {customThemes.map((theme) => (
            <div
              key={theme.id}
              className="border border-gray-200 dark:border-gray-600 rounded-lg p-4 hover:shadow-lg transition-all duration-200"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  {theme.name}
                </h3>
                <button
                  onClick={() => removeCustomTheme(theme.id)}
                  className="text-red-500 hover:text-red-700 p-1"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              
              <div className="flex gap-2 mb-3">
                {Object.values(theme.colors).map((color, index) => (
                  <div
                    key={index}
                    className="w-6 h-6 rounded border border-gray-200 dark:border-gray-600"
                    style={{ backgroundColor: color }}
                  ></div>
                ))}
              </div>
              
              <button
                onClick={() => setTheme(theme.id as any)}
                className="w-full px-3 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                Apply Theme
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Palette className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No Custom Themes Yet
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Create your first custom theme to get started
          </p>
          <button
            onClick={() => setIsCreating(true)}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Create Your First Theme
          </button>
        </div>
      )}
    </div>
  )
}

export default CustomThemes