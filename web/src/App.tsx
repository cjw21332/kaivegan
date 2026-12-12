import { useEffect, useState } from 'react'
import { ClipboardList, DatabaseZap, Leaf, ShoppingCart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Toaster } from '@/components/ui/sonner'
import { api, type Product } from '@/lib/api'
import { cn } from '@/lib/utils'
import { Orders } from '@/pages/Orders'
import { Register } from '@/pages/Register'

type View = 'register' | 'orders'

export default function App() {
  const [view, setView] = useState<View>('register')
  const [products, setProducts] = useState<Product[] | null>(null)
  const [error, setError] = useState('')

  const loadMenu = () => {
    setError('')
    api.products().then(setProducts, (e: Error) => setError(e.message))
  }
  useEffect(loadMenu, [])

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-7xl items-center gap-4 px-4">
          <div className="flex items-center gap-2">
            <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
              <Leaf className="size-4" />
            </span>
            <span className="font-bold tracking-widest">KAI-VEGAN</span>
            <span className="hidden text-sm text-muted-foreground sm:inline">· Point of Sale</span>
          </div>
          <nav aria-label="Main" className="ml-auto flex gap-1">
            {(
              [
                ['register', 'Register', ShoppingCart],
                ['orders', 'Orders', ClipboardList],
              ] as const
            ).map(([v, label, Icon]) => (
              <Button
                key={v}
                variant="ghost"
                aria-current={view === v ? 'page' : undefined}
                onClick={() => setView(v)}
                className={cn(view === v && 'bg-accent text-accent-foreground')}
              >
                <Icon /> {label}
              </Button>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6">
        {view === 'orders' ? (
          <Orders />
        ) : error ? (
          <div role="alert" className="mx-auto mt-16 max-w-md rounded-2xl border bg-card p-8 text-center">
            <DatabaseZap className="mx-auto mb-3 size-10 text-destructive" />
            <h2 className="mb-1 text-lg font-semibold">Menu unavailable</h2>
            <p className="mb-4 text-sm text-muted-foreground">{error}</p>
            <Button onClick={loadMenu}>Try again</Button>
          </div>
        ) : products ? (
          <Register products={products} />
        ) : (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:mr-[424px] xl:grid-cols-4" aria-busy="true" aria-label="Loading menu">
            {Array.from({ length: 8 }, (_, i) => (
              <div key={i} className="h-40 animate-pulse rounded-xl bg-muted motion-reduce:animate-none" />
            ))}
          </div>
        )}
      </main>
      <Toaster position="top-center" richColors />
    </div>
  )
}
