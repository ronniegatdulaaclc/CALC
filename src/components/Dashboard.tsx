import { Student } from './StudentForm';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Users, GraduationCap, BookOpen, TrendingUp } from 'lucide-react';

interface DashboardProps {
  students: Student[];
}

export function Dashboard({ students }: DashboardProps) {
  const totalStudents = students.length;
  const activeStudents = students.filter(s => s.status === 'active').length;
  const graduatedStudents = students.filter(s => s.status === 'graduated').length;
  const inactiveStudents = students.filter(s => s.status === 'inactive').length;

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
      title: 'Graduated',
      value: graduatedStudents,
      icon: GraduationCap,
      description: 'Successfully completed'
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
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.description}</p>
                  </div>
                  <Icon className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          );
        })}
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
                    <span className="text-sm font-medium">{program}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-20 bg-muted rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full" 
                          style={{ width: `${(count / totalStudents) * 100}%` }}
                        />
                      </div>
                      <span className="text-sm text-muted-foreground">{count}</span>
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
                <span className="font-medium">{activeStudents}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge variant="outline">Graduated</Badge>
                  <span className="text-sm">Completed program</span>
                </div>
                <span className="font-medium">{graduatedStudents}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">Inactive</Badge>
                  <span className="text-sm">Temporarily inactive</span>
                </div>
                <span className="font-medium">{inactiveStudents}</span>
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