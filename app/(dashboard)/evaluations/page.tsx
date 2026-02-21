import { format } from "date-fns"
import { Sparkles } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { mockEvaluations, mockCourses } from "@/lib/mock-data"

const statusStyles: Record<string, string> = {
  graded: "bg-accent/10 text-accent border-0",
  pending: "bg-warning/10 text-warning-foreground border-0",
  submitted: "bg-primary/10 text-primary border-0",
}

export default function EvaluationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Evaluations</h1>
        <p className="text-muted-foreground mt-1">
          View all evaluations, scores, and AI-generated feedback
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-5">
            <p className="text-sm font-medium text-muted-foreground">Total Evaluations</p>
            <p className="text-2xl font-bold text-foreground mt-1">{mockEvaluations.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <p className="text-sm font-medium text-muted-foreground">Pending</p>
            <p className="text-2xl font-bold text-foreground mt-1">
              {mockEvaluations.filter((e) => e.status === "pending").length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <p className="text-sm font-medium text-muted-foreground">Average Score</p>
            <p className="text-2xl font-bold text-foreground mt-1">
              {(() => {
                const graded = mockEvaluations.filter((e) => e.score !== undefined)
                if (graded.length === 0) return "N/A"
                const avg = Math.round(
                  graded.reduce((sum, e) => sum + (e.score! / e.maxScore) * 100, 0) / graded.length
                )
                return `${avg}%`
              })()}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Evaluations</CardTitle>
          <CardDescription>Complete list of evaluations across all courses</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Evaluation</TableHead>
                <TableHead className="hidden sm:table-cell">Course</TableHead>
                <TableHead className="hidden md:table-cell">Type</TableHead>
                <TableHead className="hidden md:table-cell">Due Date</TableHead>
                <TableHead className="text-right">Score</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockEvaluations.map((evaluation) => {
                const course = mockCourses.find((c) => c.id === evaluation.courseId)
                return (
                  <TableRow key={evaluation.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{evaluation.title}</span>
                        {evaluation.aiGenerated && (
                          <Sparkles className="size-3.5 text-accent shrink-0" />
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell text-muted-foreground">
                      {course?.name}
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <Badge variant="outline" className="capitalize text-xs">
                        {evaluation.type}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-muted-foreground">
                      {format(new Date(evaluation.dueDate), "MMM d, yyyy")}
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      {evaluation.score !== undefined
                        ? `${evaluation.score}/${evaluation.maxScore}`
                        : "-"}
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge variant="secondary" className={statusStyles[evaluation.status]}>
                        {evaluation.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Feedback section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="size-5 text-accent" />
            AI-Generated Feedback
          </CardTitle>
          <CardDescription>Personalized feedback from AI-graded evaluations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-1">
            {mockEvaluations
              .filter((e) => e.feedback)
              .map((evaluation, idx, arr) => (
                <div key={evaluation.id}>
                  <div className="py-3">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-foreground">{evaluation.title}</p>
                      <span className="text-sm font-semibold text-foreground">
                        {evaluation.score}/{evaluation.maxScore}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1.5 italic leading-relaxed">
                      {evaluation.feedback}
                    </p>
                  </div>
                  {idx < arr.length - 1 && <Separator />}
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
