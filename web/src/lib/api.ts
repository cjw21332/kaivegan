export type Category = 'pizza' | 'gulay' | 'addon' | 'drink'
export type OrderType = 'dine_in' | 'take_out'

export type Product = {
  id: number
  code: string
  name: string
  category: Category
  description: string
  price: string
}

export type TransactionItem = {
  id: number
  product_id: number
  product_name: string
  unit_price: string
  quantity: number
  line_total: string
}

export type Transaction = {
  id: number
  transaction_number: string
  order_type: OrderType
  total_price: string
  amount_paid: string
  cash_change: string
  created_at: string
  items: TransactionItem[]
}

export type DayReport = {
  date: string
  summary: { orders: number; sales: string; items: number }
  transactions: Transaction[]
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  let res: Response
  try {
    res = await fetch(url, { ...init, headers: { 'content-type': 'application/json', ...init?.headers } })
  } catch {
    throw new Error('Cannot reach the server. Is "npm run dev" running?')
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error ?? `Request failed (${res.status})`)
  return data as T
}

export const api = {
  products: () => request<Product[]>('/api/products'),
  checkout: (body: { order_type: OrderType; items: { product_id: number; quantity: number }[]; amount_paid: string }) =>
    request<Transaction>('/api/transactions', { method: 'POST', body: JSON.stringify(body) }),
  day: (date: string) => request<DayReport>(`/api/transactions?date=${date}`),
}

export const CATEGORIES: { value: Category; label: string }[] = [
  { value: 'pizza', label: 'Pizzas' },
  { value: 'gulay', label: 'Gulay Set' },
  { value: 'addon', label: 'Add-ons' },
  { value: 'drink', label: 'Drinks' },
]

export const ORDER_TYPE_LABEL: Record<OrderType, string> = { dine_in: 'Dine-In', take_out: 'Take-Out' }

/** Money as integer centavos on the client too. */
export const toCents = (v: string | number) => Math.round(Number(v) * 100)
const peso = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' })
export const formatCents = (c: number) => peso.format(c / 100)
export const formatPeso = (v: string | number) => formatCents(toCents(v))

export const today = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
