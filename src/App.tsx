import { useState, useEffect } from 'react'
import ThemeProvider from './contexts/ThemeContext'
import ThemeControls from './components/ThemeControls'
import ThemeShowcase from './components/ThemeShowcase'
import SystemSync from './components/SystemSync'
import CustomThemes from './components/CustomThemes'

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="container mx-auto px-4 py-8">
          <header className="text-center mb-8">
            <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4 animate-fade-in">
              Theme Switcher Studio
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8 animate-slide-up">
              Experience seamless theme switching with system synchronization, custom themes, and smooth transitions
            </p>
            
            <ThemeControls />
          </header>
          
          <div className="grid gap-8">
            <SystemSync />
            <ThemeShowcase />
            <CustomThemes />
          </div>
        </div>
      </div>
    </ThemeProvider>
  )
}

export default App