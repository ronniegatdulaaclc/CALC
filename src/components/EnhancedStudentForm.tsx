import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { toast } from 'sonner@2.0.3';
import { ChevronRight, ChevronLeft } from 'lucide-react';

export interface Grade {
  id: string;
  subject: string;
  semester: string;
  grade: string;
  credits: number;
  academicYear: string;
}

export interface Payment {
  id: string;
  amount: number;
  date: string;
  type: 'tuition' | 'registration' | 'lab' | 'library' | 'other';
  status: 'paid' | 'pending' | 'overdue';
  method?: 'cash' | 'card' | 'bank_transfer' | 'online';
  reference?: string;
  notes?: string;
}

export interface EnhancedStudent {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  studentId: string;
  program: string;
  enrollmentDate: string;
  status: 'active' | 'inactive' | 'graduated';
  phone: string;
  dateOfBirth: string;
  address: string;
  emergencyContact: string;
  emergencyPhone: string;
  grades: Grade[];
  payments: Payment[];
  totalFees: number;
  paidAmount: number;
}

interface EnhancedStudentFormProps {
  student?: EnhancedStudent;
  onSubmit: (student: Omit<EnhancedStudent, 'id'>) => void;
  onCancel?: () => void;
  isEditing?: boolean;
}

const programs = [
  'Computer Science',
  'Engineering',
  'Business Administration',
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'English Literature',
  'History',
  'Psychology'
];

const programFees: Record<string, number> = {
  'Computer Science': 5000,
  'Engineering': 6000,
  'Business Administration': 4500,
  'Mathematics': 4000,
  'Physics': 4500,
  'Chemistry': 4500,
  'Biology': 4500,
  'English Literature': 3500,
  'History': 3500,
  'Psychology': 4000
};

export function EnhancedStudentForm({ student, onSubmit, onCancel, isEditing = false }: EnhancedStudentFormProps) {
  const [currentStep, setCurrentStep] = useState<'personal' | 'academic' | 'payment'>('personal');
  
  const [formData, setFormData] = useState({
    firstName: student?.firstName || '',
    lastName: student?.lastName || '',
    email: student?.email || '',
    studentId: student?.studentId || '',
    program: student?.program || '',
    enrollmentDate: student?.enrollmentDate || new Date().toISOString().split('T')[0],
    status: student?.status || 'active' as const,
    phone: student?.phone || '',
    dateOfBirth: student?.dateOfBirth || '',
    address: student?.address || '',
    emergencyContact: student?.emergencyContact || '',
    emergencyPhone: student?.emergencyPhone || '',
    totalFees: student?.totalFees || 0,
    paidAmount: student?.paidAmount || 0,
    grades: student?.grades || [],
    payments: student?.payments || []
  });

  const [paymentData, setPaymentData] = useState({
    amount: '',
    type: 'registration' as const,
    method: 'cash' as const,
    reference: '',
    notes: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validatePersonalInfo = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.emergencyContact.trim()) newErrors.emergencyContact = 'Emergency contact is required';
    if (!formData.emergencyPhone.trim()) newErrors.emergencyPhone = 'Emergency phone is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateAcademicInfo = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.studentId.trim()) newErrors.studentId = 'Student ID is required';
    if (!formData.program) newErrors.program = 'Program is required';
    if (!formData.enrollmentDate) newErrors.enrollmentDate = 'Enrollment date is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => {
      const updated = { ...prev, [field]: value };
      
      // Update total fees when program changes
      if (field === 'program') {
        updated.totalFees = (programFees[value] || 0) + 500; // +500 for registration
      }
      
      return updated;
    });
    
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleAddPayment = () => {
    if (!paymentData.amount || parseFloat(paymentData.amount) <= 0) {
      toast.error('Please enter a valid payment amount');
      return;
    }

    const newPayment: Payment = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      amount: parseFloat(paymentData.amount),
      date: new Date().toISOString(),
      type: paymentData.type,
      status: 'paid',
      method: paymentData.method,
      reference: paymentData.reference,
      notes: paymentData.notes
    };

    setFormData(prev => ({
      ...prev,
      payments: [...prev.payments, newPayment],
      paidAmount: prev.paidAmount + newPayment.amount
    }));

    setPaymentData({
      amount: '',
      type: 'registration',
      method: 'cash',
      reference: '',
      notes: ''
    });

    toast.success('Payment added successfully');
  };

  const handleNextStep = () => {
    if (currentStep === 'personal') {
      if (validatePersonalInfo()) {
        setCurrentStep('academic');
      }
    } else if (currentStep === 'academic') {
      if (validateAcademicInfo()) {
        setCurrentStep('payment');
      }
    }
  };

  const handlePreviousStep = () => {
    if (currentStep === 'payment') {
      setCurrentStep('academic');
    } else if (currentStep === 'academic') {
      setCurrentStep('personal');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (currentStep !== 'payment') {
      handleNextStep();
      return;
    }

    if (validatePersonalInfo() && validateAcademicInfo()) {
      onSubmit(formData);
      if (!isEditing) {
        toast.success('Student enrolled successfully!');
      } else {
        toast.success('Student information updated!');
      }
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{isEditing ? 'Edit Student' : 'Enroll New Student'}</CardTitle>
        <CardDescription>
          {currentStep === 'personal' && 'Enter personal and contact information'}
          {currentStep === 'academic' && 'Enter academic details and program selection'}
          {currentStep === 'payment' && 'Manage payment information'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs value={currentStep} onValueChange={(value) => setCurrentStep(value as any)}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="personal">Personal Info</TabsTrigger>
            <TabsTrigger value="academic">Academic Info</TabsTrigger>
            <TabsTrigger value="payment">Payment</TabsTrigger>
          </TabsList>

          <form onSubmit={handleSubmit} className="mt-6">
            <TabsContent value="personal" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input
                    id="firstName"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    placeholder="Enter first name"
                  />
                  {errors.firstName && <p className="text-destructive text-sm">{errors.firstName}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input
                    id="lastName"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    placeholder="Enter last name"
                  />
                  {errors.lastName && <p className="text-destructive text-sm">{errors.lastName}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="Enter email address"
                />
                {errors.email && <p className="text-destructive text-sm">{errors.email}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    placeholder="Enter phone number"
                  />
                  {errors.phone && <p className="text-destructive text-sm">{errors.phone}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                  />
                  {errors.dateOfBirth && <p className="text-destructive text-sm">{errors.dateOfBirth}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Address *</Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  placeholder="Enter full address"
                />
                {errors.address && <p className="text-destructive text-sm">{errors.address}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="emergencyContact">Emergency Contact Name *</Label>
                  <Input
                    id="emergencyContact"
                    value={formData.emergencyContact}
                    onChange={(e) => handleInputChange('emergencyContact', e.target.value)}
                    placeholder="Enter emergency contact name"
                  />
                  {errors.emergencyContact && <p className="text-destructive text-sm">{errors.emergencyContact}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="emergencyPhone">Emergency Contact Phone *</Label>
                  <Input
                    id="emergencyPhone"
                    value={formData.emergencyPhone}
                    onChange={(e) => handleInputChange('emergencyPhone', e.target.value)}
                    placeholder="Enter emergency contact phone"
                  />
                  {errors.emergencyPhone && <p className="text-destructive text-sm">{errors.emergencyPhone}</p>}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="academic" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="studentId">Student ID *</Label>
                  <Input
                    id="studentId"
                    value={formData.studentId}
                    onChange={(e) => handleInputChange('studentId', e.target.value)}
                    placeholder="Enter student ID"
                  />
                  {errors.studentId && <p className="text-destructive text-sm">{errors.studentId}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="enrollmentDate">Enrollment Date *</Label>
                  <Input
                    id="enrollmentDate"
                    type="date"
                    value={formData.enrollmentDate}
                    onChange={(e) => handleInputChange('enrollmentDate', e.target.value)}
                  />
                  {errors.enrollmentDate && <p className="text-destructive text-sm">{errors.enrollmentDate}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="program">Program *</Label>
                <Select value={formData.program} onValueChange={(value) => handleInputChange('program', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a program" />
                  </SelectTrigger>
                  <SelectContent>
                    {programs.map((program) => (
                      <SelectItem key={program} value={program}>
                        {program}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.program && <p className="text-destructive text-sm">{errors.program}</p>}
              </div>

              {formData.program && (
                <div className="bg-muted p-4 rounded-lg">
                  <h4>Program Fees</h4>
                  <div className="mt-2 space-y-1">
                    <div className="flex justify-between">
                      <span>Tuition Fee:</span>
                      <span>${programFees[formData.program]?.toLocaleString() || 0}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Registration Fee:</span>
                      <span>$500</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-border">
                      <span>Total:</span>
                      <span>${formData.totalFees.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select value={formData.status} onValueChange={(value: 'active' | 'inactive' | 'graduated') => handleInputChange('status', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                    <SelectItem value="graduated">Graduated</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </TabsContent>

            <TabsContent value="payment" className="space-y-4">
              <div className="bg-muted p-4 rounded-lg space-y-2">
                <div className="flex justify-between">
                  <span>Total Fees:</span>
                  <span className="font-mono">${formData.totalFees.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-green-600 dark:text-green-400">
                  <span>Paid Amount:</span>
                  <span className="font-mono">${formData.paidAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-border">
                  <span>Balance Due:</span>
                  <span className="font-mono text-destructive">
                    ${(formData.totalFees - formData.paidAmount).toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="border rounded-lg p-4 space-y-4">
                <h4>Add Payment</h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="amount">Amount</Label>
                    <Input
                      id="amount"
                      type="number"
                      step="0.01"
                      value={paymentData.amount}
                      onChange={(e) => setPaymentData(prev => ({ ...prev, amount: e.target.value }))}
                      placeholder="0.00"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="paymentType">Payment Type</Label>
                    <Select value={paymentData.type} onValueChange={(value: any) => setPaymentData(prev => ({ ...prev, type: value }))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="registration">Registration Fee</SelectItem>
                        <SelectItem value="tuition">Tuition Fee</SelectItem>
                        <SelectItem value="lab">Lab Fee</SelectItem>
                        <SelectItem value="library">Library Fee</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="method">Payment Method</Label>
                    <Select value={paymentData.method} onValueChange={(value: any) => setPaymentData(prev => ({ ...prev, method: value }))}>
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

                  <div className="space-y-2">
                    <Label htmlFor="reference">Reference Number</Label>
                    <Input
                      id="reference"
                      value={paymentData.reference}
                      onChange={(e) => setPaymentData(prev => ({ ...prev, reference: e.target.value }))}
                      placeholder="Transaction reference"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Notes</Label>
                  <Input
                    id="notes"
                    value={paymentData.notes}
                    onChange={(e) => setPaymentData(prev => ({ ...prev, notes: e.target.value }))}
                    placeholder="Additional notes"
                  />
                </div>

                <Button type="button" onClick={handleAddPayment} variant="outline" className="w-full">
                  Add Payment
                </Button>
              </div>

              {formData.payments.length > 0 && (
                <div className="border rounded-lg p-4">
                  <h4 className="mb-3">Payment History</h4>
                  <div className="space-y-2">
                    {formData.payments.map((payment) => (
                      <div key={payment.id} className="flex justify-between items-center p-2 bg-muted rounded">
                        <div>
                          <p className="font-mono">${payment.amount.toLocaleString()}</p>
                          <p className="text-sm text-muted-foreground">
                            {payment.type.replace('_', ' ').toUpperCase()} - {payment.method?.replace('_', ' ').toUpperCase()}
                          </p>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {new Date(payment.date).toLocaleDateString()}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </TabsContent>

            <div className="flex justify-between gap-2 pt-6">
              <div>
                {currentStep !== 'personal' && (
                  <Button type="button" variant="outline" onClick={handlePreviousStep}>
                    <ChevronLeft className="h-4 w-4 mr-2" />
                    Previous
                  </Button>
                )}
              </div>
              
              <div className="flex gap-2">
                {onCancel && (
                  <Button type="button" variant="outline" onClick={onCancel}>
                    Cancel
                  </Button>
                )}
                
                {currentStep !== 'payment' ? (
                  <Button type="button" onClick={handleNextStep}>
                    Next
                    <ChevronRight className="h-4 w-4 ml-2" />
                  </Button>
                ) : (
                  <Button type="submit">
                    {isEditing ? 'Update Student' : 'Complete Enrollment'}
                  </Button>
                )}
              </div>
            </div>
          </form>
        </Tabs>
      </CardContent>
    </Card>
  );
}
