import { useEffect, useState } from 'react'
import { ReceiptText, RefreshCw } from 'lucide-react'
import { ReceiptDialog } from '@/components/Receipt'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { api, formatPeso, ORDER_TYPE_LABEL, today, type DayReport, type Transaction } from '@/lib/api'

export function Orders() {
  const [date, setDate] = useState(today())
  const [report, setReport] = useState<DayReport | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<Transaction | null>(null)

  const load = (d: string) => {
    setLoading(true)
    setError('')
    api
      .day(d)
      .then(setReport, (e: Error) => setError(e.message))
      .finally(() => setLoading(false))
  }
  useEffect(() => load(date), [date])

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Orders</h1>
          <p className="text-sm text-muted-foreground">Every transaction saved to the Kaivegan database.</p>
        </div>
        <div className="flex items-end gap-2">
          <div className="space-y-1">
            <Label htmlFor="date">Date</Label>
            <Input id="date" type="date" value={date} max={today()} onChange={(e) => e.target.value && setDate(e.target.value)} className="h-9" />
          </div>
          <Button variant="outline" size="icon-lg" aria-label="Refresh" onClick={() => load(date)}>
            <RefreshCw className={loading ? 'animate-spin motion-reduce:animate-none' : ''} />
          </Button>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Stat label="Sales" value={report ? formatPeso(report.summary.sales) : '—'} />
        <Stat label="Orders" value={report ? String(report.summary.orders) : '—'} />
        <Stat label="Items sold" value={report ? String(report.summary.items) : '—'} />
      </div>

      <Card>
        <CardContent className="p-0">
          {error ? (
            <p role="alert" className="p-8 text-center text-destructive">{error}</p>
          ) : report && report.transactions.length === 0 ? (
            <div className="flex flex-col items-center gap-2 p-10 text-center text-muted-foreground">
              <ReceiptText className="size-8 opacity-40" /> No orders on this date.
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-4">Transaction</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Items</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                  <TableHead className="text-right">Paid</TableHead>
                  <TableHead className="pr-4 text-right">Change</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {report?.transactions.map((t) => (
                  <TableRow
                    key={t.id}
                    tabIndex={0}
                    className="cursor-pointer"
                    onClick={() => setSelected(t)}
                    onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setSelected(t))}
                  >
                    <TableCell className="pl-4 font-mono text-xs">{t.transaction_number}</TableCell>
                    <TableCell>{new Date(t.created_at.replace(' ', 'T')).toLocaleTimeString('en-PH', { hour: 'numeric', minute: '2-digit' })}</TableCell>
                    <TableCell>
                      <Badge variant={t.order_type === 'dine_in' ? 'secondary' : 'outline'}>{ORDER_TYPE_LABEL[t.order_type]}</Badge>
                    </TableCell>
                    <TableCell className="max-w-64 truncate text-muted-foreground">
                      {t.items.map((i) => `${i.quantity}× ${i.product_name}`).join(', ')}
                    </TableCell>
                    <TableCell className="text-right font-medium tabular-nums">{formatPeso(t.total_price)}</TableCell>
                    <TableCell className="text-right tabular-nums">{formatPeso(t.amount_paid)}</TableCell>
                    <TableCell className="pr-4 text-right tabular-nums">{formatPeso(t.cash_change)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <ReceiptDialog transaction={selected} onClose={() => setSelected(null)} title="Receipt" />
    </div>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle className="text-sm font-normal text-muted-foreground">{label}</CardTitle>
      </CardHeader>
      <CardContent className="text-2xl font-semibold tabular-nums">{value}</CardContent>
    </Card>
  )
}
