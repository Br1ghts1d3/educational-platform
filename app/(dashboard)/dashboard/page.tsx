import { StatCards } from "@/components/dashboard/stat-cards"
import { CourseProgress } from "@/components/dashboard/course-progress"
import { UpcomingEvaluations } from "@/components/dashboard/upcoming-evaluations"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { mockUser } from "@/lib/mock-data"

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Welcome back, {mockUser.name.split(" ")[0]}
        </h1>
        <p className="text-muted-foreground mt-1">
          {"Here's an overview of your academic progress"}
        </p>
      </div>

      {/* Stat cards */}
      <StatCards />

      {/* Content grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        <CourseProgress />
        <UpcomingEvaluations />
      </div>

      {/* Activity */}
      <RecentActivity />
    </div>
  )
}
