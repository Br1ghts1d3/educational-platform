import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { mockCourses } from "@/lib/mock-data"

const statusColors: Record<string, string> = {
  enrolled: "bg-primary/10 text-primary border-0",
  completed: "bg-accent/10 text-accent border-0",
  upcoming: "bg-muted text-muted-foreground border-0",
}

export function CourseProgress() {
  const activeCourses = mockCourses.filter((c) => c.status !== "upcoming")

  return (
    <Card>
      <CardHeader>
        <CardTitle>Course Progress</CardTitle>
        <CardDescription>Your active and completed courses</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-5">
          {activeCourses.map((course) => (
            <Link
              key={course.id}
              href={`/courses/${course.id}`}
              className="block group"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors truncate">
                    {course.name}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">{course.instructor}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {course.grade && (
                    <span className="text-sm font-semibold text-foreground">{course.grade}</span>
                  )}
                  <Badge variant="secondary" className={statusColors[course.status]}>
                    {course.status}
                  </Badge>
                </div>
              </div>
              <div className="mt-2 flex items-center gap-3">
                <Progress value={course.progress} className="h-1.5 flex-1" />
                <span className="text-xs font-medium text-muted-foreground w-8 text-right">
                  {course.progress}%
                </span>
              </div>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
