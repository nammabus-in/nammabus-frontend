import axios from 'axios'
import type { Bus, SearchFilters, District } from '@/types/bus.types'

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? '/api',
  timeout: 10000,
})

export const getDistricts = async (): Promise<District[]> => {
  const { data } = await API.get<District[]>('/districts')
  return data
}

export const searchBuses = async (filters: SearchFilters): Promise<{
  localBuses: Bus[]
  nearbyBuses: Bus[]
  totalCount: number
}> => {
  const { data } = await API.get('/buses/search', { params: filters })
  return data
}

export const getBusById = async (busId: string): Promise<Bus> => {
  const { data } = await API.get<Bus>(`/buses/${busId}`)
  return data
}

export const getProtectedMediaUrl = async (mediaId: string): Promise<string> => {
  const { data } = await API.get<{ streamUrl: string }>(`/media/${mediaId}/stream`)
  return data.streamUrl
}
