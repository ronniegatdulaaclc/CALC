import { useState } from 'react';
import { EnhancedStudentForm, EnhancedStudent } from './components/EnhancedStudentForm';
import { EnhancedStudentList } from './components/EnhancedStudentList';
import { EnhancedStudentDetails } from './components/EnhancedStudentDetails';
import { EnhancedDashboard } from './components/EnhancedDashboard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner@2.0.3';

export default function App() {
  const [students, setStudents] = useState<EnhancedStudent[]>([]);
  const [editingStudent, setEditingStudent] = useState<EnhancedStudent | null>(null);
  const [viewingStudent, setViewingStudent] = useState<EnhancedStudent | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleAddStudent = (studentData: Omit<EnhancedStudent, 'id'>) => {
    const newStudent: EnhancedStudent = {
      ...studentData,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9)
    };
    setStudents(prev => [...prev, newStudent]);
    setActiveTab('students');
  };

  const handleEditStudent = (student: EnhancedStudent) => {
    setEditingStudent(student);
    setViewingStudent(null);
    setActiveTab('enroll');
  };

  const handleUpdateStudent = (studentData: Omit<EnhancedStudent, 'id'>) => {
    if (editingStudent) {
      setStudents(prev => 
        prev.map(s => s.id === editingStudent.id ? { ...studentData, id: editingStudent.id } : s)
      );
      setEditingStudent(null);
      setActiveTab('students');
    }
  };

  const handleDeleteStudent = (studentId: string) => {
    setStudents(prev => prev.filter(s => s.id !== studentId));
    toast.success('Student removed successfully');
  };

  const handleViewStudent = (student: EnhancedStudent) => {
    setViewingStudent(student);
  };

  const handleCancelEdit = () => {
    setEditingStudent(null);
    setActiveTab('students');
  };

  const handleUpdateStudentFromDetails = (updatedStudent: EnhancedStudent) => {
    setStudents(prev => 
      prev.map(s => s.id === updatedStudent.id ? updatedStudent : s)
    );
    setViewingStudent(updatedStudent);
  };

  if (viewingStudent) {
    return (
      <div className="min-h-screen bg-background">
        <EnhancedStudentDetails
          student={viewingStudent}
          onClose={() => setViewingStudent(null)}
          onEdit={handleEditStudent}
          onUpdateStudent={handleUpdateStudentFromDetails}
        />
        <Toaster />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-4 max-w-7xl">
        <div className="mb-8">
          <h1 className="text-center mb-2">Student Enrollment System</h1>
          <p className="text-center text-muted-foreground">
            Complete enrollment management with grades, payments, and analytics
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="enroll">
              {editingStudent ? 'Edit Student' : 'Enroll Student'}
            </TabsTrigger>
            <TabsTrigger value="students">All Students</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard">
            <EnhancedDashboard students={students} />
          </TabsContent>

          <TabsContent value="enroll">
            <EnhancedStudentForm
              student={editingStudent || undefined}
              onSubmit={editingStudent ? handleUpdateStudent : handleAddStudent}
              onCancel={editingStudent ? handleCancelEdit : undefined}
              isEditing={!!editingStudent}
            />
          </TabsContent>

          <TabsContent value="students">
            <EnhancedStudentList
              students={students}
              onEditStudent={handleEditStudent}
              onDeleteStudent={handleDeleteStudent}
              onViewStudent={handleViewStudent}
            />
          </TabsContent>
        </Tabs>
      </div>
      <Toaster />
    </div>
  );
}
