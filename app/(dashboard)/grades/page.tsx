import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { mockGrades } from "@/lib/mock-data"

function getGradeColor(grade: string): string {
  if (grade.startsWith("A")) return "bg-accent/10 text-accent border-0"
  if (grade.startsWith("B")) return "bg-primary/10 text-primary border-0"
  if (grade.startsWith("C")) return "bg-warning/10 text-warning-foreground border-0"
  return "bg-destructive/10 text-destructive border-0"
}

export default function GradesPage() {
  const totalCredits = mockGrades.reduce((sum, g) => sum + g.credits, 0)
  const weightedSum = mockGrades.reduce((sum, g) => sum + g.score * g.credits, 0)
  const gpa = totalCredits > 0 ? (weightedSum / totalCredits / 100 * 4).toFixed(2) : "0.00"
  const avgScore = totalCredits > 0 ? Math.round(weightedSum / totalCredits) : 0

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Grades</h1>
        <p className="text-muted-foreground mt-1">
          View your academic performance and GPA
        </p>
      </div>

      {/* GPA overview */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-5">
            <p className="text-sm font-medium text-muted-foreground">Cumulative GPA</p>
            <p className="text-3xl font-bold text-foreground mt-1">{gpa}</p>
            <p className="text-xs text-muted-foreground mt-1">out of 4.00</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <p className="text-sm font-medium text-muted-foreground">Average Score</p>
            <p className="text-3xl font-bold text-foreground mt-1">{avgScore}%</p>
            <Progress value={avgScore} className="h-2 mt-2" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <p className="text-sm font-medium text-muted-foreground">Total Credits</p>
            <p className="text-3xl font-bold text-foreground mt-1">{totalCredits}</p>
            <p className="text-xs text-muted-foreground mt-1">credits completed</p>
          </CardContent>
        </Card>
      </div>

      {/* Grade table */}
      <Card>
        <CardHeader>
          <CardTitle>Grade Report</CardTitle>
          <CardDescription>Detailed grades by course and semester</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Course</TableHead>
                <TableHead className="hidden sm:table-cell">Semester</TableHead>
                <TableHead className="hidden md:table-cell">Credits</TableHead>
                <TableHead className="text-right">Score</TableHead>
                <TableHead className="text-right">Grade</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockGrades.map((grade) => (
                <TableRow key={grade.courseId}>
                  <TableCell className="font-medium">{grade.courseName}</TableCell>
                  <TableCell className="hidden sm:table-cell text-muted-foreground">
                    {grade.semester}
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-muted-foreground">
                    {grade.credits}
                  </TableCell>
                  <TableCell className="text-right font-medium">{grade.score}%</TableCell>
                  <TableCell className="text-right">
                    <Badge variant="secondary" className={getGradeColor(grade.grade)}>
                      {grade.grade}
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
