export type BusType = 'mini' | 'standard' | 'luxury'
export type Purpose = 'school' | 'corporate' | 'wedding' | 'pilgrimage' | 'family' | 'other'

export interface District {
  id: string
  name: string
  nearbyDistricts: string[]
}

export interface BusOperator {
  id: string
  name: string
  district: string
  phone: string
  whatsapp: string
  rating: number
  totalBookings: number
  since: number
}

export interface BusMedia {
  id: string
  type: 'photo' | 'video'
  label: string
  url: string
  thumbnailUrl: string
  durationSeconds?: number
}

export interface Bus {
  id: string
  name: string
  busType: BusType
  seats: number
  district: string
  pricePerDay: number
  operator: BusOperator
  amenities: string[]
  media: BusMedia[]
  isAvailable: boolean
  rating: number
  totalBookings: number
  manufactureYear: number
  permitType: string
  driverIncluded: boolean
}

export interface SearchFilters {
  district: string
  destination: string
  journeyDate: string
  returnDate?: string
  seats?: string
  purpose?: Purpose
  busType?: BusType
  maxPricePerDay?: number
}

export interface BookingRequest {
  busId: string
  customerName: string
  customerPhone: string
  journeyDate: string
  returnDate?: string
  passengers: number
  pickupLocation: string
  specialRequirements?: string
  paymentMethod: 'online' | 'whatsapp' | 'direct'
}

export interface QuoteRequest {
  customerName: string
  customerPhone: string
  fromDistrict: string
  destination: string
  journeyDate: string
  passengers: number
  busType?: BusType
  purpose?: Purpose
  notes?: string
}
