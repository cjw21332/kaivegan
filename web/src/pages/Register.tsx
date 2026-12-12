import { useMemo, useRef, useState } from 'react'
import { Minus, Plus, Search, ShoppingBag, Trash2, UtensilsCrossed } from 'lucide-react'
import { toast } from 'sonner'
import { ReceiptDialog } from '@/components/Receipt'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { api, CATEGORIES, formatCents, toCents, type Category, type OrderType, type Product, type Transaction } from '@/lib/api'
import { cn } from '@/lib/utils'

// Product photos live in web/public/products/<code>.jpg (credits in CREDITS.md there).
const photo = (p: Product) => `/products/${p.code}.jpg`
const QUICK_CASH = [100, 200, 500, 1000]
const MONEY_RE = /^\d{0,7}(\.\d{0,2})?$/

export function Register({ products }: { products: Product[] }) {
  const [cart, setCart] = useState<Map<number, number>>(new Map())
  const [category, setCategory] = useState<Category | 'all'>('all')
  const [query, setQuery] = useState('')
  const [orderType, setOrderType] = useState<OrderType | ''>('')
  const [paid, setPaid] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [receipt, setReceipt] = useState<Transaction | null>(null)
  const paidRef = useRef<HTMLInputElement>(null)
  const orderRef = useRef<HTMLElement>(null)

  const byId = useMemo(() => new Map(products.map((p) => [p.id, p])), [products])
  const visible = products.filter(
    (p) => (category === 'all' || p.category === category) && p.name.toLowerCase().includes(query.trim().toLowerCase()),
  )
  const lines = [...cart].flatMap(([id, qty]) => {
    const p = byId.get(id)
    return p ? [{ p, qty, cents: toCents(p.price) * qty }] : []
  })
  const totalCents = lines.reduce((s, l) => s + l.cents, 0)
  const itemCount = lines.reduce((s, l) => s + l.qty, 0)
  const paidCents = paid === '' || paid === '.' ? 0 : toCents(paid)
  const changeCents = paidCents - totalCents
  const canCharge = lines.length > 0 && orderType !== '' && paid !== '' && changeCents >= 0 && !submitting

  const setQty = (id: number, qty: number) =>
    setCart((c) => {
      const next = new Map(c)
      if (qty <= 0) next.delete(id)
      else next.set(id, Math.min(qty, 999))
      return next
    })

  const reset = () => {
    setCart(new Map())
    setPaid('')
    setOrderType('')
  }

  const charge = async () => {
    if (orderType === '') {
      toast.error(lines.length ? 'Choose Dine-In or Take-Out.' : 'Add at least one item.')
      return
    }
    if (!canCharge) {
      if (!lines.length) toast.error('Add at least one item.')
      else if (paid === '') { toast.error('Enter the amount paid.'); paidRef.current?.focus() }
      else if (changeCents < 0) toast.error(`Insufficient payment. Short by ${formatCents(-changeCents)}.`)
      return
    }
    setSubmitting(true)
    try {
      const t = await api.checkout({
        order_type: orderType,
        items: lines.map((l) => ({ product_id: l.p.id, quantity: l.qty })),
        amount_paid: paid,
      })
      setReceipt(t)
      reset()
    } catch (e) {
      toast.error((e as Error).message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="grid gap-6 pb-20 lg:grid-cols-[1fr_400px] lg:pb-0">
      {/* Menu */}
      <section aria-label="Menu" className="min-w-0">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Tabs value={category} onValueChange={(v) => setCategory(v as Category | 'all')}>
            <TabsList className="h-9">
              <TabsTrigger value="all">All</TabsTrigger>
              {CATEGORIES.map((c) => (
                <TabsTrigger key={c.value} value={c.value}>
                  {c.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
          <div className="relative sm:w-56">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              aria-label="Search menu"
              placeholder="Search menu"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-9 pl-8"
            />
          </div>
        </div>

        {visible.length === 0 ? (
          <p className="rounded-xl border border-dashed p-10 text-center text-muted-foreground">No items match "{query}".</p>
        ) : (
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
            {visible.map((p) => {
              const qty = cart.get(p.id) ?? 0
              return (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => setQty(p.id, qty + 1)}
                    aria-label={`Add ${p.name}, ${formatCents(toCents(p.price))}${qty ? `, ${qty} in order` : ''}`}
                    className={cn(
                      'group relative flex h-full w-full flex-col overflow-hidden rounded-xl border bg-card text-left transition-all outline-none',
                      'hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md focus-visible:ring-3 focus-visible:ring-ring/50 active:translate-y-0 motion-reduce:transform-none',
                      qty > 0 && 'border-primary ring-1 ring-primary',
                    )}
                  >
                    <span className="block aspect-[4/3] overflow-hidden bg-muted">
                      <img
                        src={photo(p)}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="size-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none"
                      />
                    </span>
                    <span className="flex flex-1 flex-col p-3">
                    <span className="font-medium leading-tight">{p.name}</span>
                    <span className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{p.description}</span>
                    <span className="mt-auto flex items-center justify-between pt-3">
                      <span className="font-semibold tabular-nums">{formatCents(toCents(p.price))}</span>
                      <span className="grid size-7 place-items-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:scale-110 motion-reduce:transform-none">
                        <Plus className="size-4" />
                      </span>
                    </span>
                    </span>
                    {qty > 0 && <Badge className="absolute top-2 right-2 tabular-nums shadow">{qty}</Badge>}
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </section>

      {/* Order panel */}
      <aside ref={orderRef} aria-label="Current order" className="flex scroll-mt-20 flex-col rounded-2xl border bg-card shadow-sm lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)]">
        <div className="flex items-center justify-between p-4 pb-3">
          <h2 className="text-lg font-semibold">Current order</h2>
          <Button variant="ghost" size="sm" onClick={reset} disabled={!lines.length && !paid && !orderType}>
            <Trash2 /> Clear
          </Button>
        </div>

        <RadioGroup
          value={orderType}
          onValueChange={(v) => setOrderType(v as OrderType)}
          aria-label="Order type"
          className="grid-cols-2 px-4"
        >
          {(
            [
              ['dine_in', 'Dine-In', UtensilsCrossed],
              ['take_out', 'Take-Out', ShoppingBag],
            ] as const
          ).map(([value, label, Icon]) => (
            <Label
              key={value}
              className={cn(
                'flex cursor-pointer items-center gap-2 rounded-lg border p-2.5 transition-colors hover:bg-muted',
                orderType === value && 'border-primary bg-accent',
              )}
            >
              <RadioGroupItem value={value} />
              <Icon className="size-4" /> {label}
            </Label>
          ))}
        </RadioGroup>

        <Separator className="mt-4" />

        <ScrollArea className="min-h-32 flex-1 lg:min-h-0">
          {lines.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2 p-8 text-center text-sm text-muted-foreground">
              <ShoppingBag className="size-8 opacity-40" />
              Tap a menu item to add it.
            </div>
          ) : (
            <ul className="divide-y px-4">
              {lines.map(({ p, qty, cents }) => (
                <li key={p.id} className="flex items-center gap-2 py-2.5 animate-in fade-in slide-in-from-top-1 motion-reduce:animate-none">
                  <img src={photo(p)} alt="" className="size-10 shrink-0 rounded-md object-cover" />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium">{p.name}</div>
                    <div className="text-xs text-muted-foreground tabular-nums">{formatCents(toCents(p.price))} each</div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button variant="outline" size="icon-sm" aria-label={`Remove one ${p.name}`} onClick={() => setQty(p.id, qty - 1)}>
                      <Minus />
                    </Button>
                    <Input
                      aria-label={`${p.name} quantity`}
                      inputMode="numeric"
                      value={qty}
                      onChange={(e) => {
                        const digits = e.target.value.replace(/\D/g, '')
                        if (digits) setQty(p.id, Number(digits)) // empty while editing: keep the line; use − to remove
                      }}
                      className="h-7 w-11 px-1 text-center tabular-nums"
                    />
                    <Button variant="outline" size="icon-sm" aria-label={`Add one ${p.name}`} onClick={() => setQty(p.id, qty + 1)}>
                      <Plus />
                    </Button>
                  </div>
                  <div className="w-20 text-right text-sm font-medium tabular-nums">{formatCents(cents)}</div>
                </li>
              ))}
            </ul>
          )}
        </ScrollArea>

        <div className="space-y-3 rounded-b-2xl border-t bg-muted/40 p-4">
          <div className="flex items-baseline justify-between">
            <span className="text-sm text-muted-foreground">
              Total · {itemCount} item{itemCount === 1 ? '' : 's'}
            </span>
            <span key={totalCents} className="text-2xl font-bold tabular-nums animate-in fade-in zoom-in-95 duration-200 motion-reduce:animate-none">
              {formatCents(totalCents)}
            </span>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="paid">Amount paid</Label>
            <div className="relative">
              <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground">₱</span>
              <Input
                id="paid"
                ref={paidRef}
                inputMode="decimal"
                autoComplete="off"
                placeholder="0.00"
                value={paid}
                aria-invalid={paid !== '' && changeCents < 0}
                onChange={(e) => MONEY_RE.test(e.target.value) && setPaid(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && charge()}
                className="h-10 pl-7 text-base tabular-nums"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              <Button variant="secondary" size="sm" disabled={!totalCents} onClick={() => setPaid((totalCents / 100).toFixed(2))}>
                Exact
              </Button>
              {QUICK_CASH.map((v) => (
                <Button key={v} variant="secondary" size="sm" onClick={() => setPaid(String(v))}>
                  ₱{v}
                </Button>
              ))}
            </div>
          </div>

          <div className="flex items-baseline justify-between" aria-live="polite">
            <span className="text-sm text-muted-foreground">{changeCents < 0 && paid !== '' ? 'Short by' : 'Change'}</span>
            <span className={cn('text-lg font-semibold tabular-nums', paid !== '' && changeCents < 0 && 'text-destructive')}>
              {paid === '' ? '—' : formatCents(Math.abs(changeCents))}
            </span>
          </div>

          {/* Stays clickable when not ready so a toast can say what's missing. */}
          <Button size="lg" className={cn('h-11 w-full text-base', !canCharge && 'opacity-60')} onClick={charge} disabled={submitting}>
            {submitting ? 'Saving…' : `Charge ${formatCents(totalCents)}`}
          </Button>
        </div>
      </aside>

      {/* Mobile: keep the total in reach while browsing the menu */}
      {lines.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-10 flex items-center justify-between gap-3 border-t bg-background/95 p-3 backdrop-blur lg:hidden">
          <div>
            <div className="text-xs text-muted-foreground">{itemCount} item{itemCount === 1 ? "" : "s"}</div>
            <div className="text-lg font-bold tabular-nums">{formatCents(totalCents)}</div>
          </div>
          <Button size="lg" className="h-11 px-5" onClick={() => orderRef.current?.scrollIntoView({ behavior: "smooth" })}>
            View order
          </Button>
        </div>
      )}

      <ReceiptDialog transaction={receipt} onClose={() => setReceipt(null)} closeLabel="New order" />
    </div>
  )
}
