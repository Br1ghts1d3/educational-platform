import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, BookOpen, Clock, Target } from "lucide-react"
import { mockPrograms, mockCourses } from "@/lib/mock-data"

export default function ProgramsPage() {
  const program = mockPrograms[0]
  const progressPercent = Math.round(
    (program.completedCredits / program.totalCredits) * 100
  )
  const enrolledCourses = mockCourses.filter((c) => c.status === "enrolled")
  const completedCourses = mockCourses.filter((c) => c.status === "completed")

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">My Programs</h1>
        <p className="text-muted-foreground mt-1">
          Track your degree progress and enrolled programs
        </p>
      </div>

      {/* Program overview */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-xl">{program.name}</CardTitle>
              <CardDescription className="mt-1.5 max-w-2xl">
                {program.description}
              </CardDescription>
            </div>
            <Badge className="bg-primary/10 text-primary border-0">Active</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Progress bar */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Overall Progress</span>
                <span className="font-semibold text-foreground">{progressPercent}%</span>
              </div>
              <Progress value={progressPercent} className="h-2.5" />
            </div>

            {/* Stat grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex items-center gap-3 rounded-lg border p-3">
                <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10">
                  <Target className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Credits Earned</p>
                  <p className="text-lg font-bold text-foreground">
                    {program.completedCredits}
                    <span className="text-sm font-normal text-muted-foreground">
                      {" "}/ {program.totalCredits}
                    </span>
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-lg border p-3">
                <div className="flex size-9 items-center justify-center rounded-lg bg-accent/10">
                  <BookOpen className="size-4 text-accent" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Active Courses</p>
                  <p className="text-lg font-bold text-foreground">{enrolledCourses.length}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-lg border p-3">
                <div className="flex size-9 items-center justify-center rounded-lg bg-accent/10">
                  <GraduationCap className="size-4 text-accent" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Completed</p>
                  <p className="text-lg font-bold text-foreground">{completedCourses.length}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-lg border p-3">
                <div className="flex size-9 items-center justify-center rounded-lg bg-muted">
                  <Clock className="size-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Duration</p>
                  <p className="text-lg font-bold text-foreground">{program.duration}</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Current courses in program */}
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4">Courses in Program</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {mockCourses.map((course) => (
            <Card key={course.id} className="group hover:shadow-md transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                      {course.name}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">{course.instructor}</p>
                  </div>
                  <Badge
                    variant="secondary"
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
                <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
                  {course.description}
                </p>
                <div className="mt-3 flex items-center gap-3">
                  <Progress value={course.progress} className="h-1.5 flex-1" />
                  <span className="text-xs font-medium text-muted-foreground">
                    {course.progress}%
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                  <span>{course.credits} credits</span>
                  {course.grade && <span className="font-semibold text-foreground">{course.grade}</span>}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
