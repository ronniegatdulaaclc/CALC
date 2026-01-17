import { useState } from 'react';
import { Payment, EnhancedStudent } from './EnhancedStudentForm';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Progress } from './ui/progress';
import { toast } from 'sonner@2.0.3';
import { Plus, DollarSign, CreditCard, Calendar, FileText } from 'lucide-react';

interface PaymentManagementProps {
  student: EnhancedStudent;
  onUpdatePayments: (payments: Payment[], paidAmount: number) => void;
}

export function PaymentManagement({ student, onUpdatePayments }: PaymentManagementProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newPayment, setNewPayment] = useState({
    amount: '',
    type: 'tuition' as const,
    method: 'cash' as const,
    reference: '',
    notes: ''
  });

  const balance = student.totalFees - student.paidAmount;
  const paymentProgress = (student.paidAmount / student.totalFees) * 100;

  const handleAddPayment = () => {
    if (!newPayment.amount || parseFloat(newPayment.amount) <= 0) {
      toast.error('Please enter a valid payment amount');
      return;
    }

    const payment: Payment = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      amount: parseFloat(newPayment.amount),
      date: new Date().toISOString(),
      type: newPayment.type,
      status: 'paid',
      method: newPayment.method,
      reference: newPayment.reference || undefined,
      notes: newPayment.notes || undefined
    };

    const updatedPayments = [...student.payments, payment];
    const updatedPaidAmount = student.paidAmount + payment.amount;

    onUpdatePayments(updatedPayments, updatedPaidAmount);
    
    setNewPayment({
      amount: '',
      type: 'tuition',
      method: 'cash',
      reference: '',
      notes: ''
    });
    
    setDialogOpen(false);
    toast.success('Payment recorded successfully');
  };

  const getPaymentTypeColor = (type: string) => {
    switch (type) {
      case 'tuition': return 'default';
      case 'registration': return 'secondary';
      case 'lab': return 'outline';
      case 'library': return 'outline';
      default: return 'secondary';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'default';
      case 'pending': return 'secondary';
      case 'overdue': return 'destructive';
      default: return 'secondary';
    }
  };

  return (
    <div className="space-y-6">
      {/* Payment Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2 text-muted-foreground mb-2">
              <DollarSign className="h-4 w-4" />
              <p>Total Fees</p>
            </div>
            <p className="text-3xl">${student.totalFees.toLocaleString()}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2 text-muted-foreground mb-2">
              <CreditCard className="h-4 w-4" />
              <p>Paid Amount</p>
            </div>
            <p className="text-3xl text-green-600 dark:text-green-400">
              ${student.paidAmount.toLocaleString()}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2 text-muted-foreground mb-2">
              <FileText className="h-4 w-4" />
              <p>Balance Due</p>
            </div>
            <p className="text-3xl text-destructive">
              ${balance.toLocaleString()}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Payment Progress */}
      <Card>
        <CardContent className="p-6">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Payment Progress</span>
              <span>{paymentProgress.toFixed(1)}% Complete</span>
            </div>
            <Progress value={paymentProgress} className="h-3" />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>${student.paidAmount.toLocaleString()} paid</span>
              <span>${balance.toLocaleString()} remaining</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Add Payment Button */}
      <div className="flex justify-between items-center">
        <h3>Payment History</h3>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Record Payment
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Record New Payment</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="bg-muted p-3 rounded-lg">
                <div className="flex justify-between text-sm">
                  <span>Outstanding Balance:</span>
                  <span className="font-mono">${balance.toLocaleString()}</span>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="amount">Amount *</Label>
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  value={newPayment.amount}
                  onChange={(e) => setNewPayment(prev => ({ ...prev, amount: e.target.value }))}
                  placeholder="0.00"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="paymentType">Payment Type *</Label>
                  <Select value={newPayment.type} onValueChange={(value: any) => setNewPayment(prev => ({ ...prev, type: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="tuition">Tuition Fee</SelectItem>
                      <SelectItem value="registration">Registration Fee</SelectItem>
                      <SelectItem value="lab">Lab Fee</SelectItem>
                      <SelectItem value="library">Library Fee</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="method">Payment Method *</Label>
                  <Select value={newPayment.method} onValueChange={(value: any) => setNewPayment(prev => ({ ...prev, method: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cash">Cash</SelectItem>
                      <SelectItem value="card">Credit/Debit Card</SelectItem>
                      <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                      <SelectItem value="online">Online Payment</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="reference">Reference/Transaction Number</Label>
                <Input
                  id="reference"
                  value={newPayment.reference}
                  onChange={(e) => setNewPayment(prev => ({ ...prev, reference: e.target.value }))}
                  placeholder="Transaction reference (optional)"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Notes</Label>
                <Input
                  id="notes"
                  value={newPayment.notes}
                  onChange={(e) => setNewPayment(prev => ({ ...prev, notes: e.target.value }))}
                  placeholder="Additional notes (optional)"
                />
              </div>

              <div className="flex gap-2 pt-4">
                <Button onClick={handleAddPayment} className="flex-1">
                  Record Payment
                </Button>
                <Button variant="outline" onClick={() => setDialogOpen(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Payment History Table */}
      {student.payments.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center text-muted-foreground">
            No payments recorded yet. Add payments to track payment history.
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Transaction History ({student.payments.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead>Reference</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {student.payments
                  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                  .map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          {new Date(payment.date).toLocaleDateString()}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getPaymentTypeColor(payment.type) as any}>
                          {payment.type.replace('_', ' ').toUpperCase()}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-mono">
                        ${payment.amount.toLocaleString()}
                      </TableCell>
                      <TableCell className="capitalize">
                        {payment.method?.replace('_', ' ')}
                      </TableCell>
                      <TableCell className="font-mono text-sm">
                        {payment.reference || '-'}
                      </TableCell>
                      <TableCell>
                        <Badge variant={getStatusColor(payment.status) as any}>
                          {payment.status.toUpperCase()}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {/* Payment Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Payment Breakdown by Type</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {(['tuition', 'registration', 'lab', 'library', 'other'] as const).map((type) => {
              const typePayments = student.payments.filter(p => p.type === type);
              const typeTotal = typePayments.reduce((sum, p) => sum + p.amount, 0);
              
              if (typeTotal === 0) return null;
              
              return (
                <div key={type} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div>
                    <p className="capitalize">{type.replace('_', ' ')} Fee</p>
                    <p className="text-sm text-muted-foreground">
                      {typePayments.length} payment{typePayments.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                  <p className="font-mono">${typeTotal.toLocaleString()}</p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
