import { useState } from 'react';
import { EnhancedStudent } from './EnhancedStudentForm';
import { GradeManagement } from './GradeManagement';
import { PaymentManagement } from './PaymentManagement';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Separator } from './ui/separator';
import { Mail, Phone, Calendar, GraduationCap, User, Hash, X, MapPin, Users } from 'lucide-react';

interface EnhancedStudentDetailsProps {
  student: EnhancedStudent;
  onClose: () => void;
  onEdit: (student: EnhancedStudent) => void;
  onUpdateStudent: (student: EnhancedStudent) => void;
}

export function EnhancedStudentDetails({ student, onClose, onEdit, onUpdateStudent }: EnhancedStudentDetailsProps) {
  const [activeTab, setActiveTab] = useState('overview');

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'active': return 'default';
      case 'inactive': return 'secondary';
      case 'graduated': return 'outline';
      default: return 'secondary';
    }
  };

  const handleUpdateGrades = (grades: any[]) => {
    onUpdateStudent({ ...student, grades });
  };

  const handleUpdatePayments = (payments: any[], paidAmount: number) => {
    onUpdateStudent({ ...student, payments, paidAmount });
  };

  const calculateAge = (dateOfBirth: string) => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="container mx-auto max-w-6xl">
        <Card>
          <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-4">
            <div className="flex-1">
              <div className="flex items-center gap-4">
                <div>
                  <CardTitle className="text-3xl">{student.firstName} {student.lastName}</CardTitle>
                  <p className="text-muted-foreground mt-1">Student ID: {student.studentId}</p>
                </div>
                <Badge variant={getStatusBadgeVariant(student.status) as any} className="text-sm">
                  {student.status.charAt(0).toUpperCase() + student.status.slice(1)}
                </Badge>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-5 w-5" />
            </Button>
          </CardHeader>

          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="grades">Grades & GPA</TabsTrigger>
                <TabsTrigger value="payments">Payments</TabsTrigger>
                <TabsTrigger value="personal">Personal Info</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-4">
                      <p className="text-sm text-muted-foreground">Current GPA</p>
                      <p className="text-2xl">
                        {student.grades.length > 0
                          ? (student.grades.reduce((sum, g) => {
                              const gradePoints: Record<string, number> = {
                                'A+': 4.0, 'A': 4.0, 'A-': 3.7,
                                'B+': 3.3, 'B': 3.0, 'B-': 2.7,
                                'C+': 2.3, 'C': 2.0, 'C-': 1.7,
                                'D+': 1.3, 'D': 1.0, 'F': 0.0
                              };
                              return sum + (gradePoints[g.grade] || 0) * g.credits;
                            }, 0) / student.grades.reduce((sum, g) => sum + g.credits, 0)).toFixed(2)
                          : 'N/A'}
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <p className="text-sm text-muted-foreground">Total Credits</p>
                      <p className="text-2xl">
                        {student.grades.reduce((sum, g) => sum + g.credits, 0)}
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <p className="text-sm text-muted-foreground">Payment Status</p>
                      <p className="text-2xl">
                        {((student.paidAmount / student.totalFees) * 100).toFixed(0)}%
                      </p>
                    </CardContent>
                  </Card>
                </div>

                {/* Basic Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3>Contact Information</h3>
                    
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-sm text-muted-foreground">Email</p>
                          <p>{student.email}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-sm text-muted-foreground">Phone</p>
                          <p>{student.phone}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-sm text-muted-foreground">Address</p>
                          <p>{student.address}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3>Academic Information</h3>
                    
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <GraduationCap className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-sm text-muted-foreground">Program</p>
                          <p>{student.program}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-sm text-muted-foreground">Enrollment Date</p>
                          <p>{new Date(student.enrollmentDate).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <Hash className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-sm text-muted-foreground">Student ID</p>
                          <p className="font-mono">{student.studentId}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Financial Summary */}
                <div>
                  <h3 className="mb-4">Financial Summary</h3>
                  <div className="bg-muted p-4 rounded-lg space-y-2">
                    <div className="flex justify-between">
                      <span>Total Fees:</span>
                      <span className="font-mono">${student.totalFees.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-green-600 dark:text-green-400">
                      <span>Paid Amount:</span>
                      <span className="font-mono">${student.paidAmount.toLocaleString()}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between">
                      <span>Balance Due:</span>
                      <span className="font-mono text-destructive">
                        ${(student.totalFees - student.paidAmount).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="grades">
                <GradeManagement student={student} onUpdateGrades={handleUpdateGrades} />
              </TabsContent>

              <TabsContent value="payments">
                <PaymentManagement student={student} onUpdatePayments={handleUpdatePayments} />
              </TabsContent>

              <TabsContent value="personal" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3>Personal Details</h3>
                    
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-sm text-muted-foreground">Full Name</p>
                          <p>{student.firstName} {student.lastName}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-sm text-muted-foreground">Date of Birth</p>
                          <p>
                            {new Date(student.dateOfBirth).toLocaleDateString()} 
                            {student.dateOfBirth && ` (${calculateAge(student.dateOfBirth)} years old)`}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-sm text-muted-foreground">Email</p>
                          <p>{student.email}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-sm text-muted-foreground">Phone</p>
                          <p>{student.phone}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-sm text-muted-foreground">Address</p>
                          <p>{student.address}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3>Emergency Contact</h3>
                    
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-sm text-muted-foreground">Contact Name</p>
                          <p>{student.emergencyContact}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-sm text-muted-foreground">Contact Phone</p>
                          <p>{student.emergencyPhone}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>

            <Separator className="my-6" />

            {/* Actions */}
            <div className="flex gap-2">
              <Button onClick={() => onEdit(student)}>
                Edit Student Information
              </Button>
              <Button variant="outline" onClick={onClose}>
                Close
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
