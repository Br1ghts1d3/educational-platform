import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, BookOpen, User, Award, Sparkles } from "lucide-react"
import { format } from "date-fns"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { mockCourses, mockEvaluations } from "@/lib/mock-data"

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const course = mockCourses.find((c) => c.id === id)

  if (!course) {
    notFound()
  }

  const courseEvals = mockEvaluations.filter((e) => e.courseId === id)

  return (
    <div className="space-y-6">
      {/* Back button + header */}
      <div>
        <Button variant="ghost" size="sm" asChild className="-ml-2 mb-2">
          <Link href="/courses">
            <ArrowLeft className="size-4 mr-1" />
            Back to Courses
          </Link>
        </Button>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              {course.name}
            </h1>
            <p className="text-muted-foreground mt-1">{course.description}</p>
          </div>
          <Badge
            className={
              course.status === "enrolled"
                ? "bg-primary/10 text-primary border-0"
                : course.status === "completed"
                ? "bg-accent/10 text-accent border-0"
                : "bg-muted text-muted-foreground border-0"
            }
          >
            {course.status}
          </Badge>
        </div>
      </div>

      {/* Course meta */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10">
              <User className="size-4 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Instructor</p>
              <p className="text-sm font-semibold text-foreground">{course.instructor}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex size-9 items-center justify-center rounded-lg bg-accent/10">
              <BookOpen className="size-4 text-accent" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Credits</p>
              <p className="text-sm font-semibold text-foreground">{course.credits} credits</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10">
              <Award className="size-4 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Current Grade</p>
              <p className="text-sm font-semibold text-foreground">{course.grade || "N/A"}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Progress */}
      <Card>
        <CardHeader>
          <CardTitle>Course Progress</CardTitle>
          <CardDescription>Your advancement in this course</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Completion</span>
              <span className="font-semibold text-foreground">{course.progress}%</span>
            </div>
            <Progress value={course.progress} className="h-2.5" />
          </div>
        </CardContent>
      </Card>

      {/* Evaluations */}
      <Card>
        <CardHeader>
          <CardTitle>Evaluations</CardTitle>
          <CardDescription>Tests and assignments for this course</CardDescription>
        </CardHeader>
        <CardContent>
          {courseEvals.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-6">
              No evaluations yet
            </p>
          ) : (
            <div className="space-y-1">
              {courseEvals.map((evaluation, idx) => (
                <div key={evaluation.id}>
                  <div className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-medium text-foreground">
                            {evaluation.title}
                          </p>
                          {evaluation.aiGenerated && (
                            <Sparkles className="size-3.5 text-accent" />
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          Due {format(new Date(evaluation.dueDate), "MMM d, yyyy")}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {evaluation.score !== undefined && (
                        <span className="text-sm font-semibold text-foreground">
                          {evaluation.score}/{evaluation.maxScore}
                        </span>
                      )}
                      <Badge
                        variant="secondary"
                        className={
                          evaluation.status === "graded"
                            ? "bg-accent/10 text-accent border-0"
                            : evaluation.status === "pending"
                            ? "bg-warning/10 text-warning-foreground border-0"
                            : "bg-primary/10 text-primary border-0"
                        }
                      >
                        {evaluation.status}
                      </Badge>
                    </div>
                  </div>
                  {evaluation.feedback && (
                    <p className="text-xs text-muted-foreground pb-3 pl-0 italic">
                      {evaluation.feedback}
                    </p>
                  )}
                  {idx < courseEvals.length - 1 && <Separator />}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
