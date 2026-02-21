import { BookOpen, GraduationCap, ClipboardCheck, TrendingUp } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { mockCourses, mockEvaluations, mockGrades, mockPrograms } from "@/lib/mock-data"

export function StatCards() {
  const activeCourses = mockCourses.filter((c) => c.status === "enrolled").length
  const pendingEvals = mockEvaluations.filter((e) => e.status === "pending").length
  const avgScore =
    mockGrades.length > 0
      ? Math.round(mockGrades.reduce((sum, g) => sum + g.score, 0) / mockGrades.length)
      : 0
  const programProgress = mockPrograms[0]
    ? Math.round((mockPrograms[0].completedCredits / mockPrograms[0].totalCredits) * 100)
    : 0

  const stats = [
    {
      label: "Active Courses",
      value: activeCourses,
      description: `${mockCourses.filter((c) => c.status === "completed").length} completed`,
      icon: BookOpen,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      label: "Pending Evaluations",
      value: pendingEvals,
      description: "Due this month",
      icon: ClipboardCheck,
      color: "text-warning-foreground",
      bg: "bg-warning/10",
    },
    {
      label: "Average Score",
      value: `${avgScore}%`,
      description: "Across all courses",
      icon: TrendingUp,
      color: "text-accent",
      bg: "bg-accent/10",
    },
    {
      label: "Program Progress",
      value: `${programProgress}%`,
      description: `${mockPrograms[0]?.completedCredits || 0} of ${mockPrograms[0]?.totalCredits || 0} credits`,
      icon: GraduationCap,
      color: "text-primary",
      bg: "bg-primary/10",
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.label}>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
              <div className={`flex size-9 items-center justify-center rounded-lg ${stat.bg}`}>
                <stat.icon className={`size-4 ${stat.color}`} />
              </div>
            </div>
            <div className="mt-3">
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{stat.description}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
