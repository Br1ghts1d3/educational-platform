import { format } from "date-fns"
import { Sparkles, Clock } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { mockEvaluations, mockCourses } from "@/lib/mock-data"

const typeLabels: Record<string, string> = {
  quiz: "Quiz",
  midterm: "Midterm",
  final: "Final",
  assignment: "Assignment",
}

export function UpcomingEvaluations() {
  const pending = mockEvaluations.filter((e) => e.status === "pending")

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upcoming Evaluations</CardTitle>
        <CardDescription>Pending tests and assignments</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {pending.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-6">
              No pending evaluations
            </p>
          ) : (
            pending.map((evaluation) => {
              const course = mockCourses.find((c) => c.id === evaluation.courseId)
              return (
                <div
                  key={evaluation.id}
                  className="flex items-start gap-3 rounded-lg border p-3"
                >
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Clock className="size-4 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-foreground truncate">
                        {evaluation.title}
                      </p>
                      {evaluation.aiGenerated && (
                        <Sparkles className="size-3.5 shrink-0 text-accent" />
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {course?.name}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">
                        {typeLabels[evaluation.type]}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        Due {format(new Date(evaluation.dueDate), "MMM d, yyyy")}
                      </span>
                    </div>
                  </div>
                </div>
              )
            })
          )}
        </div>
      </CardContent>
    </Card>
  )
}
