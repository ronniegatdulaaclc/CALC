import { Student } from './StudentForm';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Separator } from './ui/separator';
import { Mail, Phone, Calendar, GraduationCap, User, Hash, X } from 'lucide-react';

interface StudentDetailsProps {
  student: Student;
  onClose: () => void;
  onEdit: (student: Student) => void;
}

export function StudentDetails({ student, onClose, onEdit }: StudentDetailsProps) {
  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'active': return 'default';
      case 'inactive': return 'secondary';
      case 'graduated': return 'outline';
      default: return 'secondary';
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-2xl">Student Details</CardTitle>
        <Button variant="ghost" size="sm" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Basic Info */}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold">{student.firstName} {student.lastName}</h3>
            <p className="text-muted-foreground">Student ID: {student.studentId}</p>
          </div>
          <Badge variant={getStatusBadgeVariant(student.status) as any} className="text-sm">
            {student.status.charAt(0).toUpperCase() + student.status.slice(1)}
          </Badge>
        </div>

        <Separator />

        {/* Contact Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-4">
            <h4 className="font-medium flex items-center gap-2">
              <User className="h-4 w-4" />
              Personal Information
            </h4>
            
            <div className="space-y-3 ml-6">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{student.email}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{student.phone}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <Hash className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">ID: {student.studentId}</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-medium flex items-center gap-2">
              <GraduationCap className="h-4 w-4" />
              Academic Information
            </h4>
            
            <div className="space-y-3 ml-6">
              <div>
                <p className="text-sm text-muted-foreground">Program</p>
                <p className="text-sm font-medium">{student.program}</p>
              </div>
              
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Enrolled</p>
                  <p className="text-sm">{new Date(student.enrollmentDate).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Separator />

        {/* Actions */}
        <div className="flex gap-2">
          <Button onClick={() => onEdit(student)}>
            Edit Student
          </Button>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}