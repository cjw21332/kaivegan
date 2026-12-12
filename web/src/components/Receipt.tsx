import { Leaf, Printer } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { formatPeso, ORDER_TYPE_LABEL, type Transaction } from '@/lib/api'

export function ReceiptDialog({
  transaction,
  onClose,
  closeLabel = 'Close',
  title = 'Payment complete',
}: {
  transaction: Transaction | null
  onClose: () => void
  closeLabel?: string
  title?: string
}) {
  return (
    <Dialog open={transaction !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>Saved as {transaction?.transaction_number}.</DialogDescription>
        </DialogHeader>
        {transaction && <Receipt t={transaction} />}
        <DialogFooter>
          <Button variant="outline" onClick={() => window.print()}>
            <Printer /> Print receipt
          </Button>
          <Button onClick={onClose} autoFocus>
            {closeLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function Receipt({ t }: { t: Transaction }) {
  const when = new Date(t.created_at.replace(' ', 'T'))
  return (
    <div id="receipt" className="rounded-lg border border-dashed bg-white p-4 font-mono text-xs text-neutral-900">
      <div className="mb-3 text-center">
        <div className="flex items-center justify-center gap-1.5 text-sm font-bold tracking-widest">
          <Leaf className="size-4" /> KAI-VEGAN
        </div>
        <div className="text-neutral-500">Your Vegan Buddy</div>
      </div>
      <div className="flex justify-between">
        <span>{t.transaction_number}</span>
        <span>{ORDER_TYPE_LABEL[t.order_type]}</span>
      </div>
      <div className="mb-2 text-neutral-500">{when.toLocaleString('en-PH')}</div>
      <hr className="my-2 border-dashed border-neutral-400" />
      <table className="w-full">
        <thead>
          <tr className="text-left text-neutral-500">
            <th className="font-normal">Item</th>
            <th className="text-right font-normal">Qty</th>
            <th className="text-right font-normal">Total</th>
          </tr>
        </thead>
        <tbody>
          {t.items.map((i) => (
            <tr key={i.id}>
              <td className="py-0.5">
                {i.product_name}
                <div className="text-neutral-500">@ {formatPeso(i.unit_price)}</div>
              </td>
              <td className="text-right align-top">{i.quantity}</td>
              <td className="text-right align-top">{formatPeso(i.line_total)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <hr className="my-2 border-dashed border-neutral-400" />
      <Row label="TOTAL" value={formatPeso(t.total_price)} bold />
      <Row label="Cash" value={formatPeso(t.amount_paid)} />
      <Row label="Change" value={formatPeso(t.cash_change)} />
      <p className="mt-3 text-center text-neutral-500">Thank you! Salamat po!</p>
    </div>
  )
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className={`flex justify-between ${bold ? 'text-sm font-bold' : ''}`}>
      <span>{label}</span>
      <span>{value}</span>
    </div>
  )
}
