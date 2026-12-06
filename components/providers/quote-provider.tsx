'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { PRODUCT_MAP } from '@/lib/data'

export type QuoteItem = { id: string; qty: number }

type QuoteContextValue = {
  items: QuoteItem[]
  count: number
  total: number
  add: (id: string, qty?: number) => void
  addMany: (entries: QuoteItem[]) => void
  setQty: (id: string, qty: number) => void
  remove: (id: string) => void
  clear: () => void
  toast: string | null
  showToast: (message: string) => void
}

const QuoteContext = createContext<QuoteContextValue | null>(null)
const STORAGE_KEY = 'nordestes:orcamento'
const MAX_QTY = 99

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<QuoteItem[]>([])
  const [hydrated, setHydrated] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as QuoteItem[]
        setItems(parsed.filter((i) => PRODUCT_MAP[i.id] && i.qty > 0))
      }
    } catch {
      // ignore corrupted storage
    }
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (hydrated) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items, hydrated])

  const showToast = useCallback((message: string) => {
    setToast(message)
    if (toastTimer.current) clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(null), 2600)
  }, [])

  const addMany = useCallback((entries: QuoteItem[]) => {
    setItems((prev) => {
      const next = [...prev]
      for (const entry of entries) {
        if (!PRODUCT_MAP[entry.id] || entry.qty <= 0) continue
        const existing = next.find((i) => i.id === entry.id)
        if (existing) existing.qty = Math.min(MAX_QTY, existing.qty + entry.qty)
        else next.push({ id: entry.id, qty: Math.min(MAX_QTY, entry.qty) })
      }
      return next.map((i) => ({ ...i }))
    })
  }, [])

  const add = useCallback((id: string, qty = 1) => addMany([{ id, qty }]), [addMany])

  const setQty = useCallback((id: string, qty: number) => {
    setItems((prev) =>
      qty <= 0
        ? prev.filter((i) => i.id !== id)
        : prev.map((i) => (i.id === id ? { ...i, qty: Math.min(MAX_QTY, Math.round(qty)) } : i)),
    )
  }, [])

  const remove = useCallback((id: string) => setItems((prev) => prev.filter((i) => i.id !== id)), [])
  const clear = useCallback(() => setItems([]), [])

  const value = useMemo<QuoteContextValue>(() => {
    const count = items.reduce((sum, i) => sum + i.qty, 0)
    const total = items.reduce((sum, i) => sum + (PRODUCT_MAP[i.id]?.price ?? 0) * i.qty, 0)
    return { items, count, total, add, addMany, setQty, remove, clear, toast, showToast }
  }, [items, add, addMany, setQty, remove, clear, toast, showToast])

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>
}

export function useQuote() {
  const ctx = useContext(QuoteContext)
  if (!ctx) throw new Error('useQuote must be used within QuoteProvider')
  return ctx
}
