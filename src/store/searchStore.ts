import { create } from 'zustand'
import type { SearchFilters, Bus } from '@/types/bus.types'

interface SearchState {
  filters: SearchFilters
  localBuses: Bus[]
  nearbyBuses: Bus[]
  isLoading: boolean
  hasSearched: boolean
  setFilters: (f: Partial<SearchFilters>) => void
  setResults: (local: Bus[], nearby: Bus[]) => void
  setLoading: (v: boolean) => void
}

export const useSearchStore = create<SearchState>((set) => ({
  filters: { district: '', destination: '', journeyDate: '' },
  localBuses: [],
  nearbyBuses: [],
  isLoading: false,
  hasSearched: false,
  setFilters: (f) => set((s) => ({ filters: { ...s.filters, ...f } })),
  setResults: (local, nearby) => set({ localBuses: local, nearbyBuses: nearby, hasSearched: true }),
  setLoading: (v) => set({ isLoading: v }),
}))
