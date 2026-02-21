import { format } from "date-fns"
import { CreditCard, CheckCircle, Clock, AlertTriangle } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { mockPayments } from "@/lib/mock-data"

const statusConfig: Record<string, { icon: typeof CheckCircle; style: string }> = {
  paid: { icon: CheckCircle, style: "bg-accent/10 text-accent border-0" },
  pending: { icon: Clock, style: "bg-warning/10 text-warning-foreground border-0" },
  overdue: { icon: AlertTriangle, style: "bg-destructive/10 text-destructive border-0" },
  failed: { icon: AlertTriangle, style: "bg-destructive/10 text-destructive border-0" },
}

function formatCurrency(amount: number, currency: string) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(amount)
}

export default function PaymentsPage() {
  const totalPaid = mockPayments
    .filter((p) => p.status === "paid")
    .reduce((sum, p) => sum + p.amount, 0)
  const totalPending = mockPayments
    .filter((p) => p.status === "pending" || p.status === "overdue")
    .reduce((sum, p) => sum + p.amount, 0)

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Payments</h1>
          <p className="text-muted-foreground mt-1">
            Manage tuition fees and payment history
          </p>
        </div>
        <Button>
          <CreditCard className="size-4 mr-2" />
          Make Payment
        </Button>
      </div>

      {/* Summary */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-5">
            <p className="text-sm font-medium text-muted-foreground">Total Paid</p>
            <p className="text-2xl font-bold text-foreground mt-1">
              {formatCurrency(totalPaid, "USD")}
            </p>
            <p className="text-xs text-accent mt-1 font-medium">This academic year</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <p className="text-sm font-medium text-muted-foreground">Outstanding Balance</p>
            <p className="text-2xl font-bold text-foreground mt-1">
              {formatCurrency(totalPending, "USD")}
            </p>
            <p className="text-xs text-warning-foreground mt-1 font-medium">Action required</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <p className="text-sm font-medium text-muted-foreground">Next Due Date</p>
            <p className="text-2xl font-bold text-foreground mt-1">
              {(() => {
                const next = mockPayments
                  .filter((p) => p.status === "pending")
                  .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())[0]
                return next ? format(new Date(next.dueDate), "MMM d, yyyy") : "None"
              })()}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Payment table */}
      <Card>
        <CardHeader>
          <CardTitle>Payment History</CardTitle>
          <CardDescription>All transactions and scheduled payments</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Description</TableHead>
                <TableHead className="hidden sm:table-cell">Due Date</TableHead>
                <TableHead className="hidden md:table-cell">Paid Date</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockPayments.map((payment) => (
                <TableRow key={payment.id}>
                  <TableCell className="font-medium">{payment.description}</TableCell>
                  <TableCell className="hidden sm:table-cell text-muted-foreground">
                    {format(new Date(payment.dueDate), "MMM d, yyyy")}
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-muted-foreground">
                    {payment.paidDate
                      ? format(new Date(payment.paidDate), "MMM d, yyyy")
                      : "-"}
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    {formatCurrency(payment.amount, payment.currency)}
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge variant="secondary" className={statusConfig[payment.status].style}>
                      {payment.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
