import { format } from "date-fns"
import { Bell, CheckCircle, AlertTriangle, Info } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { mockNotifications } from "@/lib/mock-data"

const iconMap = {
  info: Info,
  success: CheckCircle,
  warning: AlertTriangle,
  error: Bell,
}

const iconColorMap = {
  info: "text-primary bg-primary/10",
  success: "text-accent bg-accent/10",
  warning: "text-warning-foreground bg-warning/10",
  error: "text-destructive bg-destructive/10",
}

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Latest notifications and updates</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockNotifications.map((notification) => {
            const Icon = iconMap[notification.type]
            return (
              <div key={notification.id} className="flex items-start gap-3">
                <div
                  className={`flex size-8 shrink-0 items-center justify-center rounded-full ${iconColorMap[notification.type]}`}
                >
                  <Icon className="size-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-foreground">{notification.title}</p>
                    {!notification.read && (
                      <span className="size-1.5 rounded-full bg-primary shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                    {notification.message}
                  </p>
                  <p className="text-xs text-muted-foreground/60 mt-1">
                    {format(new Date(notification.createdAt), "MMM d, h:mm a")}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
