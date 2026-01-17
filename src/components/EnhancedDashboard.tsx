import { EnhancedStudent } from './EnhancedStudentForm';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Users, GraduationCap, BookOpen, TrendingUp, DollarSign, Award, CreditCard } from 'lucide-react';

interface EnhancedDashboardProps {
  students: EnhancedStudent[];
}

export function EnhancedDashboard({ students }: EnhancedDashboardProps) {
  const totalStudents = students.length;
  const activeStudents = students.filter(s => s.status === 'active').length;
  const graduatedStudents = students.filter(s => s.status === 'graduated').length;
  const inactiveStudents = students.filter(s => s.status === 'inactive').length;

  // Financial Statistics
  const totalFeesOwed = students.reduce((sum, s) => sum + s.totalFees, 0);
  const totalPaid = students.reduce((sum, s) => sum + s.paidAmount, 0);
  const totalOutstanding = totalFeesOwed - totalPaid;
  const paymentCompletionRate = totalFeesOwed > 0 ? (totalPaid / totalFeesOwed) * 100 : 0;

  // Grade Statistics
  const gradePoints: Record<string, number> = {
    'A+': 4.0, 'A': 4.0, 'A-': 3.7,
    'B+': 3.3, 'B': 3.0, 'B-': 2.7,
    'C+': 2.3, 'C': 2.0, 'C-': 1.7,
    'D+': 1.3, 'D': 1.0, 'F': 0.0
  };

  const studentsWithGrades = students.filter(s => s.grades.length > 0);
  const averageGPA = studentsWithGrades.length > 0
    ? studentsWithGrades.reduce((sum, student) => {
        const totalPoints = student.grades.reduce((pts, g) => {
          return pts + (gradePoints[g.grade] || 0) * g.credits;
        }, 0);
        const totalCredits = student.grades.reduce((cr, g) => cr + g.credits, 0);
        return sum + (totalCredits > 0 ? totalPoints / totalCredits : 0);
      }, 0) / studentsWithGrades.length
    : 0;

  const totalCreditsEarned = students.reduce((sum, s) => {
    return sum + s.grades.reduce((cr, g) => cr + g.credits, 0);
  }, 0);

  // Program distribution
  const programStats = students.reduce((acc, student) => {
    acc[student.program] = (acc[student.program] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const topPrograms = Object.entries(programStats)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 5);

  // Recent enrollments (last 30 days)
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  const recentEnrollments = students.filter(
    s => new Date(s.enrollmentDate) >= thirtyDaysAgo
  ).length;

  // Payment status distribution
  const fullyPaidStudents = students.filter(s => s.paidAmount >= s.totalFees).length;
  const partiallyPaidStudents = students.filter(s => s.paidAmount > 0 && s.paidAmount < s.totalFees).length;
  const unpaidStudents = students.filter(s => s.paidAmount === 0).length;

  const stats = [
    {
      title: 'Total Students',
      value: totalStudents,
      icon: Users,
      description: 'All enrolled students'
    },
    {
      title: 'Active Students',
      value: activeStudents,
      icon: BookOpen,
      description: 'Currently enrolled'
    },
    {
      title: 'Average GPA',
      value: averageGPA.toFixed(2),
      icon: Award,
      description: 'Overall performance'
    },
    {
      title: 'Recent Enrollments',
      value: recentEnrollments,
      icon: TrendingUp,
      description: 'Last 30 days'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.description}</p>
                  </div>
                  <Icon className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Financial Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Financial Overview
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Total Fees (All Students)</span>
                <span className="font-mono">${totalFeesOwed.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm text-green-600 dark:text-green-400">
                <span>Total Collected</span>
                <span className="font-mono">${totalPaid.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm text-destructive">
                <span>Outstanding Balance</span>
                <span className="font-mono">${totalOutstanding.toLocaleString()}</span>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <div className="flex justify-between text-sm">
                <span>Payment Completion Rate</span>
                <span>{paymentCompletionRate.toFixed(1)}%</span>
              </div>
              <Progress value={paymentCompletionRate} className="h-3" />
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2">
              <div className="text-center p-2 bg-muted rounded">
                <p className="text-xs text-muted-foreground">Fully Paid</p>
                <p className="text-lg">{fullyPaidStudents}</p>
              </div>
              <div className="text-center p-2 bg-muted rounded">
                <p className="text-xs text-muted-foreground">Partial</p>
                <p className="text-lg">{partiallyPaidStudents}</p>
              </div>
              <div className="text-center p-2 bg-muted rounded">
                <p className="text-xs text-muted-foreground">Unpaid</p>
                <p className="text-lg">{unpaidStudents}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5" />
              Academic Performance
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground">Average GPA</p>
                <p className="text-3xl">{averageGPA.toFixed(2)}</p>
                <p className="text-xs text-muted-foreground">out of 4.0</p>
              </div>
              <div className="text-center p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground">Total Credits</p>
                <p className="text-3xl">{totalCreditsEarned}</p>
                <p className="text-xs text-muted-foreground">earned</p>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <p className="text-sm">Students with Grades</p>
              <div className="flex items-center gap-2">
                <Progress 
                  value={totalStudents > 0 ? (studentsWithGrades.length / totalStudents) * 100 : 0} 
                  className="flex-1 h-3"
                />
                <span className="text-sm text-muted-foreground">
                  {studentsWithGrades.length} / {totalStudents}
                </span>
              </div>
            </div>

            <div className="pt-2">
              <p className="text-sm text-muted-foreground">
                {studentsWithGrades.length === 0 
                  ? 'No grades recorded yet'
                  : `Tracking ${studentsWithGrades.length} student${studentsWithGrades.length !== 1 ? 's' : ''} with grades`}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Program Distribution and Status Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Programs */}
        <Card>
          <CardHeader>
            <CardTitle>Popular Programs</CardTitle>
          </CardHeader>
          <CardContent>
            {topPrograms.length === 0 ? (
              <p className="text-muted-foreground text-center py-4">No enrollment data available</p>
            ) : (
              <div className="space-y-3">
                {topPrograms.map(([program, count]) => (
                  <div key={program} className="flex items-center justify-between">
                    <span className="text-sm">{program}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-muted rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full" 
                          style={{ width: `${(count / totalStudents) * 100}%` }}
                        />
                      </div>
                      <span className="text-sm text-muted-foreground w-8 text-right">{count}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Status Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Student Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge variant="default">Active</Badge>
                  <span className="text-sm">Currently enrolled</span>
                </div>
                <span>{activeStudents}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge variant="outline">Graduated</Badge>
                  <span className="text-sm">Completed program</span>
                </div>
                <span>{graduatedStudents}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">Inactive</Badge>
                  <span className="text-sm">Temporarily inactive</span>
                </div>
                <span>{inactiveStudents}</span>
              </div>

              {totalStudents > 0 && (
                <div className="pt-4 border-t">
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Completion Rate</span>
                    <span>{((graduatedStudents / totalStudents) * 100).toFixed(1)}%</span>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
