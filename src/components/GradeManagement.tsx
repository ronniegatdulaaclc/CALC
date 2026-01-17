import { useState } from 'react';
import { Grade, EnhancedStudent } from './EnhancedStudentForm';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { toast } from 'sonner@2.0.3';
import { Plus, Trash2, Award } from 'lucide-react';

interface GradeManagementProps {
  student: EnhancedStudent;
  onUpdateGrades: (grades: Grade[]) => void;
}

const gradePoints: Record<string, number> = {
  'A+': 4.0,
  'A': 4.0,
  'A-': 3.7,
  'B+': 3.3,
  'B': 3.0,
  'B-': 2.7,
  'C+': 2.3,
  'C': 2.0,
  'C-': 1.7,
  'D+': 1.3,
  'D': 1.0,
  'F': 0.0
};

const subjects = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'Computer Science',
  'English',
  'History',
  'Economics',
  'Statistics',
  'Literature',
  'Programming',
  'Data Structures',
  'Algorithms',
  'Database Systems',
  'Web Development'
];

const semesters = [
  'Fall 2023',
  'Spring 2024',
  'Summer 2024',
  'Fall 2024',
  'Spring 2025',
  'Summer 2025'
];

export function GradeManagement({ student, onUpdateGrades }: GradeManagementProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newGrade, setNewGrade] = useState({
    subject: '',
    semester: '',
    grade: '',
    credits: '3',
    academicYear: '2024-2025'
  });

  const calculateGPA = (grades: Grade[]) => {
    if (grades.length === 0) return 0;
    
    const totalPoints = grades.reduce((sum, g) => {
      return sum + (gradePoints[g.grade] || 0) * g.credits;
    }, 0);
    
    const totalCredits = grades.reduce((sum, g) => sum + g.credits, 0);
    
    return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : '0.00';
  };

  const calculateSemesterGPA = (semester: string) => {
    const semesterGrades = student.grades.filter(g => g.semester === semester);
    return calculateGPA(semesterGrades);
  };

  const handleAddGrade = () => {
    if (!newGrade.subject || !newGrade.semester || !newGrade.grade) {
      toast.error('Please fill in all required fields');
      return;
    }

    const grade: Grade = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      subject: newGrade.subject,
      semester: newGrade.semester,
      grade: newGrade.grade,
      credits: parseInt(newGrade.credits),
      academicYear: newGrade.academicYear
    };

    onUpdateGrades([...student.grades, grade]);
    
    setNewGrade({
      subject: '',
      semester: '',
      grade: '',
      credits: '3',
      academicYear: '2024-2025'
    });
    
    setDialogOpen(false);
    toast.success('Grade added successfully');
  };

  const handleDeleteGrade = (gradeId: string) => {
    onUpdateGrades(student.grades.filter(g => g.id !== gradeId));
    toast.success('Grade removed successfully');
  };

  const getGradeBadgeColor = (grade: string) => {
    if (grade.startsWith('A')) return 'default';
    if (grade.startsWith('B')) return 'secondary';
    if (grade.startsWith('C')) return 'outline';
    return 'destructive';
  };

  const groupedGrades = student.grades.reduce((acc, grade) => {
    if (!acc[grade.semester]) {
      acc[grade.semester] = [];
    }
    acc[grade.semester].push(grade);
    return acc;
  }, {} as Record<string, Grade[]>);

  const overallGPA = calculateGPA(student.grades);

  return (
    <div className="space-y-6">
      {/* GPA Overview */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground">Overall GPA</p>
              <div className="flex items-center gap-2 mt-1">
                <Award className="h-8 w-8 text-muted-foreground" />
                <p className="text-4xl">{overallGPA}</p>
                <span className="text-muted-foreground">/ 4.0</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-muted-foreground">Total Credits</p>
              <p className="text-2xl">
                {student.grades.reduce((sum, g) => sum + g.credits, 0)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Add Grade Button */}
      <div className="flex justify-between items-center">
        <h3>Grade History</h3>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Grade
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Grade</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="subject">Subject *</Label>
                <Select value={newGrade.subject} onValueChange={(value) => setNewGrade(prev => ({ ...prev, subject: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select subject" />
                  </SelectTrigger>
                  <SelectContent>
                    {subjects.map((subject) => (
                      <SelectItem key={subject} value={subject}>
                        {subject}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="semester">Semester *</Label>
                  <Select value={newGrade.semester} onValueChange={(value) => setNewGrade(prev => ({ ...prev, semester: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select semester" />
                    </SelectTrigger>
                    <SelectContent>
                      {semesters.map((semester) => (
                        <SelectItem key={semester} value={semester}>
                          {semester}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="academicYear">Academic Year</Label>
                  <Input
                    id="academicYear"
                    value={newGrade.academicYear}
                    onChange={(e) => setNewGrade(prev => ({ ...prev, academicYear: e.target.value }))}
                    placeholder="2024-2025"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="grade">Grade *</Label>
                  <Select value={newGrade.grade} onValueChange={(value) => setNewGrade(prev => ({ ...prev, grade: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select grade" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.keys(gradePoints).map((grade) => (
                        <SelectItem key={grade} value={grade}>
                          {grade} ({gradePoints[grade].toFixed(1)})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="credits">Credits *</Label>
                  <Input
                    id="credits"
                    type="number"
                    value={newGrade.credits}
                    onChange={(e) => setNewGrade(prev => ({ ...prev, credits: e.target.value }))}
                    min="1"
                    max="6"
                  />
                </div>
              </div>

              <div className="flex gap-2 pt-4">
                <Button onClick={handleAddGrade} className="flex-1">
                  Add Grade
                </Button>
                <Button variant="outline" onClick={() => setDialogOpen(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Grades by Semester */}
      {Object.keys(groupedGrades).length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center text-muted-foreground">
            No grades recorded yet. Add grades to track academic progress.
          </CardContent>
        </Card>
      ) : (
        Object.entries(groupedGrades)
          .sort(([a], [b]) => b.localeCompare(a))
          .map(([semester, grades]) => (
            <Card key={semester}>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>{semester}</CardTitle>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Semester GPA</p>
                    <p className="text-xl">{calculateSemesterGPA(semester)}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Subject</TableHead>
                      <TableHead>Grade</TableHead>
                      <TableHead>Credits</TableHead>
                      <TableHead>Points</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {grades.map((grade) => (
                      <TableRow key={grade.id}>
                        <TableCell>{grade.subject}</TableCell>
                        <TableCell>
                          <Badge variant={getGradeBadgeColor(grade.grade) as any}>
                            {grade.grade}
                          </Badge>
                        </TableCell>
                        <TableCell>{grade.credits}</TableCell>
                        <TableCell>{gradePoints[grade.grade].toFixed(1)}</TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteGrade(grade.id)}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          ))
      )}
    </div>
  );
}
