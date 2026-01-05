import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type Theme = 'light' | 'dark' | 'system' | 'blue' | 'green' | 'purple' | 'orange'

interface ThemeContextType {
  theme: Theme
  actualTheme: 'light' | 'dark'
  setTheme: (theme: Theme) => void
  systemTheme: 'light' | 'dark'
  customThemes: CustomTheme[]
  addCustomTheme: (theme: CustomTheme) => void
  removeCustomTheme: (id: string) => void
}

interface CustomTheme {
  id: string
  name: string
  colors: {
    primary: string
    secondary: string
    background: string
    surface: string
    text: string
  }
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

interface ThemeProviderProps {
  children: ReactNode
}

const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const [theme, setThemeState] = useState<Theme>(() => {
    const saved = localStorage.getItem('theme')
    return (saved as Theme) || 'system'
  })
  
  const [systemTheme, setSystemTheme] = useState<'light' | 'dark'>(() => {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  const [customThemes, setCustomThemes] = useState<CustomTheme[]>(() => {
    const saved = localStorage.getItem('customThemes')
    return saved ? JSON.parse(saved) : []
  })

  const actualTheme = theme === 'system' ? systemTheme : (theme === 'light' || theme === 'dark' ? theme : 'light')

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    
    const handleChange = (e: MediaQueryListEvent) => {
      setSystemTheme(e.matches ? 'dark' : 'light')
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  useEffect(() => {
    const root = window.document.documentElement
    
    // Remove all theme classes
    root.classList.remove('light', 'dark', 'theme-blue', 'theme-green', 'theme-purple', 'theme-orange')
    
    // Apply theme
    if (theme === 'system') {
      root.classList.add(systemTheme)
    } else if (theme === 'light' || theme === 'dark') {
      root.classList.add(theme)
    } else {
      root.classList.add('light', `theme-${theme}`)
    }

    // Apply custom theme colors if it's a custom theme
    const customTheme = customThemes.find(ct => ct.id === theme)
    if (customTheme) {
      root.style.setProperty('--color-primary', customTheme.colors.primary)
      root.style.setProperty('--color-secondary', customTheme.colors.secondary)
      root.style.setProperty('--color-background', customTheme.colors.background)
      root.style.setProperty('--color-surface', customTheme.colors.surface)
      root.style.setProperty('--color-text', customTheme.colors.text)
    } else {
      // Reset custom properties
      root.style.removeProperty('--color-primary')
      root.style.removeProperty('--color-secondary')
      root.style.removeProperty('--color-background')
      root.style.removeProperty('--color-surface')
      root.style.removeProperty('--color-text')
    }

    localStorage.setItem('theme', theme)
  }, [theme, systemTheme, customThemes])

  useEffect(() => {
    localStorage.setItem('customThemes', JSON.stringify(customThemes))
  }, [customThemes])

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme)
  }

  const addCustomTheme = (newTheme: CustomTheme) => {
    setCustomThemes(prev => [...prev, newTheme])
  }

  const removeCustomTheme = (id: string) => {
    setCustomThemes(prev => prev.filter(theme => theme.id !== id))
    if (theme === id) {
      setTheme('system')
    }
  }

  return (
    <ThemeContext.Provider value={{
      theme,
      actualTheme,
      setTheme,
      systemTheme,
      customThemes,
      addCustomTheme,
      removeCustomTheme
    }}>
      {children}
    </ThemeContext.Provider>
  )
}

export default ThemeProvider