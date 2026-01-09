"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"

interface TelegramWebApp {
  ready: () => void
  expand: () => void
  close: () => void
  enableClosingConfirmation: () => void
  disableClosingConfirmation: () => void
  setHeaderColor: (color: string) => void
  setBackgroundColor: (color: string) => void
  showAlert: (message: string) => void
  showConfirm: (message: string, callback: (confirmed: boolean) => void) => void
  showPopup: (params: any, callback?: (buttonId: string) => void) => void
  sendData: (data: string) => void
  MainButton: {
    text: string
    color: string
    textColor: string
    isVisible: boolean
    isActive: boolean
    show: () => void
    hide: () => void
    enable: () => void
    disable: () => void
    setText: (text: string) => void
    onClick: (callback: () => void) => void
    offClick: (callback: () => void) => void
  }
  BackButton: {
    isVisible: boolean
    show: () => void
    hide: () => void
    onClick: (callback: () => void) => void
    offClick: (callback: () => void) => void
  }
  HapticFeedback: {
    impactOccurred: (style: "light" | "medium" | "heavy" | "rigid" | "soft") => void
    notificationOccurred: (type: "error" | "success" | "warning") => void
    selectionChanged: () => void
  }
  initData: string
  initDataUnsafe: any
  version: string
  platform: string
  colorScheme: "light" | "dark"
  themeParams: any
  isExpanded: boolean
  viewportHeight: number
  viewportStableHeight: number
  headerColor: string
  backgroundColor: string
}

interface TelegramContextType {
  webApp: TelegramWebApp | null
  user: any
  isReady: boolean
}

const TelegramContext = createContext<TelegramContextType>({
  webApp: null,
  user: null,
  isReady: false,
})

export const useTelegram = () => useContext(TelegramContext)

export function TelegramProvider({ children }: { children: React.ReactNode }) {
  const [webApp, setWebApp] = useState<TelegramWebApp | null>(null)
  const [user, setUser] = useState<any>(null)
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    // Check if we're in Telegram Web App environment
    if (typeof window !== "undefined" && window.Telegram?.WebApp) {
      const tg = window.Telegram.WebApp
      setWebApp(tg)

      // Initialize Telegram Web App
      tg.ready()
      tg.expand()
      tg.enableClosingConfirmation()

      // Set theme colors to match our brand
      tg.setHeaderColor("#00330d")
      tg.setBackgroundColor("#ffffff")

      // Configure main button
      tg.MainButton.color = "#00330d"
      tg.MainButton.textColor = "#ffffff"

      // Get user data
      if (tg.initDataUnsafe?.user) {
        setUser(tg.initDataUnsafe.user)
      }

      setIsReady(true)

      // Handle viewport changes
      const handleViewportChanged = () => {
        // Adjust layout when viewport changes
        document.documentElement.style.setProperty("--tg-viewport-height", `${tg.viewportHeight}px`)
        document.documentElement.style.setProperty("--tg-viewport-stable-height", `${tg.viewportStableHeight}px`)
      }

      // Listen for viewport changes
      window.addEventListener("resize", handleViewportChanged)
      handleViewportChanged()

      return () => {
        window.removeEventListener("resize", handleViewportChanged)
      }
    } else {
      // Fallback for development/testing outside Telegram
      console.log("Running outside Telegram Web App environment")
      setIsReady(true)
    }
  }, [])

  return <TelegramContext.Provider value={{ webApp, user, isReady }}>{children}</TelegramContext.Provider>
}

// Global type declaration for Telegram Web App
declare global {
  interface Window {
    Telegram?: {
      WebApp: TelegramWebApp
    }
  }
}
