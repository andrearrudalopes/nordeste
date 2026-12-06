'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

type PwaContextValue = {
  isInstalled: boolean
  isOnline: boolean
  helpOpen: boolean
  closeHelp: () => void
  install: () => Promise<void>
  platform: 'ios' | 'android' | 'desktop'
  hasNativePrompt: boolean
}

const PwaContext = createContext<PwaContextValue | null>(null)

export function PwaProvider({ children }: { children: React.ReactNode }) {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null)
  const [isInstalled, setIsInstalled] = useState(false)
  const [isOnline, setIsOnline] = useState(true)
  const [helpOpen, setHelpOpen] = useState(false)
  const [platform, setPlatform] = useState<'ios' | 'android' | 'desktop'>('desktop')

  useEffect(() => {
    const ua = window.navigator.userAgent
    if (/iphone|ipad|ipod/i.test(ua) || (ua.includes('Mac') && 'ontouchend' in document)) setPlatform('ios')
    else if (/android/i.test(ua)) setPlatform('android')

    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true
    setIsInstalled(standalone)
    setIsOnline(window.navigator.onLine)

    const onPrompt = (e: Event) => {
      e.preventDefault()
      setDeferred(e as BeforeInstallPromptEvent)
    }
    const onInstalled = () => {
      setIsInstalled(true)
      setDeferred(null)
      setHelpOpen(false)
    }
    const onOnline = () => setIsOnline(true)
    const onOffline = () => setIsOnline(false)

    window.addEventListener('beforeinstallprompt', onPrompt)
    window.addEventListener('appinstalled', onInstalled)
    window.addEventListener('online', onOnline)
    window.addEventListener('offline', onOffline)

    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      navigator.serviceWorker.register('/sw.js').catch(() => {})
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt)
      window.removeEventListener('appinstalled', onInstalled)
      window.removeEventListener('online', onOnline)
      window.removeEventListener('offline', onOffline)
    }
  }, [])

  const install = useCallback(async () => {
    if (deferred) {
      await deferred.prompt()
      const choice = await deferred.userChoice
      if (choice.outcome === 'accepted') setIsInstalled(true)
      setDeferred(null)
      return
    }
    setHelpOpen(true)
  }, [deferred])

  const closeHelp = useCallback(() => setHelpOpen(false), [])

  const value = useMemo(
    () => ({ isInstalled, isOnline, helpOpen, closeHelp, install, platform, hasNativePrompt: Boolean(deferred) }),
    [isInstalled, isOnline, helpOpen, closeHelp, install, platform, deferred],
  )

  return <PwaContext.Provider value={value}>{children}</PwaContext.Provider>
}

export function usePwa() {
  const ctx = useContext(PwaContext)
  if (!ctx) throw new Error('usePwa must be used within PwaProvider')
  return ctx
}
