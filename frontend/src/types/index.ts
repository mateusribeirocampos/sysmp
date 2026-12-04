export interface User {
  id_user: number
  name: string
  email: string
  role: string
  status: 'active' | 'inactive' 
}

export interface Extras {
  id_extra: number
  receivedAt: Date
  idDocument: string
  countDaysDeLivery: number
  deliveryDeadLine: Date
  internalDeliveryUserId: number
  message: string
  isDelivered?: boolean; // Add the isDelivered property as optional
  deliveredAt?: string | null
  deliveredBy?: number | null
}

export interface Fisicos {
  id_fisico: number
  receivedAt: Date
  idDocument: string
  countDaysDeLivery: number
  deliveryDeadLine: Date
  internalDeliveryUserId: number
  message: string;
  isDelivered?: boolean; // Add the isDelivered property as optional
  deliveredAt?: string | null
  deliveredBy?: number | null
}

export interface Suspensos {
  id_suspenso: number
  receivedAt: Date
  idDocument: string
  countDaysDeLivery: number
  deliveryDeadLine: Date
  internalDeliveryUserId: number
  message: string;
  isDelivered?: boolean;
  deliveredAt?: string | null
  deliveredBy?: number | null
}

export interface AuthResponse {
  token: string
  user: User
}

export interface LoginCredentials {
  email: string
  password: string
}
