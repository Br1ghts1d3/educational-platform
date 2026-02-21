"use client"

import { useState } from "react"
import Link from "next/link"
import { Search, BookOpen } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { mockCourses } from "@/lib/mock-data"

const statusColors: Record<string, string> = {
  enrolled: "bg-primary/10 text-primary border-0",
  completed: "bg-accent/10 text-accent border-0",
  upcoming: "bg-muted text-muted-foreground border-0",
}

export default function CoursesPage() {
  const [search, setSearch] = useState("")

  const filteredCourses = mockCourses.filter((course) =>
    course.name.toLowerCase().includes(search.toLowerCase()) ||
    course.instructor.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Courses</h1>
        <p className="text-muted-foreground mt-1">
          Browse and manage your enrolled courses
        </p>
      </div>

      {/* Search bar */}
      <div className="relative max-w-sm">
        <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search courses..."
          className="pl-9"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All ({filteredCourses.length})</TabsTrigger>
          <TabsTrigger value="enrolled">
            Enrolled ({filteredCourses.filter((c) => c.status === "enrolled").length})
          </TabsTrigger>
          <TabsTrigger value="completed">
            Completed ({filteredCourses.filter((c) => c.status === "completed").length})
          </TabsTrigger>
          <TabsTrigger value="upcoming">
            Upcoming ({filteredCourses.filter((c) => c.status === "upcoming").length})
          </TabsTrigger>
        </TabsList>

        {["all", "enrolled", "completed", "upcoming"].map((tab) => (
          <TabsContent key={tab} value={tab}>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCourses
                .filter((c) => tab === "all" || c.status === tab)
                .map((course) => (
                  <Link key={course.id} href={`/courses/${course.id}`}>
                    <Card className="group h-full hover:shadow-md transition-shadow cursor-pointer">
                      <CardContent className="p-5 flex flex-col h-full">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                            <BookOpen className="size-5 text-primary" />
                          </div>
                          <Badge variant="secondary" className={statusColors[course.status]}>
                            {course.status}
                          </Badge>
                        </div>
                        <div className="mt-3 flex-1">
                          <p className="font-semibold text-foreground group-hover:text-primary transition-colors">
                            {course.name}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">{course.instructor}</p>
                          <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
                            {course.description}
                          </p>
                        </div>
                        <div className="mt-4">
                          <div className="flex items-center gap-3">
                            <Progress value={course.progress} className="h-1.5 flex-1" />
                            <span className="text-xs font-medium text-muted-foreground">
                              {course.progress}%
                            </span>
                          </div>
                          <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                            <span>{course.credits} credits</span>
                            {course.grade && (
                              <span className="font-semibold text-foreground">{course.grade}</span>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
