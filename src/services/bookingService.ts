import axios from 'axios'
import type { BookingRequest, QuoteRequest } from '@/types/bus.types'

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? '/api',
  timeout: 10000,
})

export const createBooking = async (booking: BookingRequest) => {
  const { data } = await API.post('/bookings', booking)
  return data
}

export const submitQuoteRequest = async (quote: QuoteRequest) => {
  const { data } = await API.post('/quotes', quote)
  return data
}

export const openWhatsApp = (phone: string, busName: string, district: string) => {
  const message = encodeURIComponent(
    `Hi! I found your *${busName}* on NammaBus. ` +
    `Interested in booking from *${district}*. Please share availability.`
  )
  window.open(`https://wa.me/91${phone}?text=${message}`, '_blank')
}
