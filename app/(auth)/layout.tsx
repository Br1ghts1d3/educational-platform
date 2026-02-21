import { GraduationCap } from "lucide-react"

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-svh">
      {/* Left panel - branding */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between bg-sidebar p-10 text-sidebar-foreground">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
            <GraduationCap className="size-6" />
          </div>
          <div>
            <h1 className="text-lg font-semibold">EduPlatform</h1>
            <p className="text-xs text-sidebar-foreground/60">AI-Powered University</p>
          </div>
        </div>

        <div className="space-y-6">
          <blockquote className="text-2xl font-semibold leading-relaxed text-balance">
            {"\"The beautiful thing about learning is that nobody can take it away from you.\""}
          </blockquote>
          <div>
            <p className="font-medium">B.B. King</p>
            <p className="text-sm text-sidebar-foreground/60">Musician & Educator</p>
          </div>
        </div>

        <p className="text-xs text-sidebar-foreground/40">
          {"Empowering learners with AI-driven education since 2024"}
        </p>
      </div>

      {/* Right panel - form */}
      <div className="flex flex-1 items-center justify-center p-6 lg:p-10">
        <div className="w-full max-w-sm">{children}</div>
      </div>
    </div>
  )
}
