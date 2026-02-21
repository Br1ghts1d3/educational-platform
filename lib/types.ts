// ============================================================
// Domain Types for EduPlatform
// ============================================================

export type UserRole = "student" | "teacher" | "admin"

export interface User {
  id: string
  email: string
  name: string
  avatarUrl?: string
  role: UserRole
  createdAt: string
}

export interface Program {
  id: string
  name: string
  description: string
  totalCredits: number
  completedCredits: number
  duration: string
  courses: Course[]
}

export interface Course {
  id: string
  programId: string
  name: string
  description: string
  instructor: string
  credits: number
  progress: number // 0–100
  modules: Module[]
  grade?: string
  status: "enrolled" | "completed" | "upcoming"
}

export interface Module {
  id: string
  courseId: string
  name: string
  description: string
  order: number
  isCompleted: boolean
  lessons: Lesson[]
}

export interface Lesson {
  id: string
  moduleId: string
  title: string
  type: "video" | "reading" | "quiz" | "assignment"
  duration: string
  isCompleted: boolean
}

export interface Evaluation {
  id: string
  courseId: string
  title: string
  type: "quiz" | "midterm" | "final" | "assignment"
  dueDate: string
  score?: number
  maxScore: number
  status: "pending" | "submitted" | "graded"
  aiGenerated: boolean
  feedback?: string
}

export interface Grade {
  courseId: string
  courseName: string
  grade: string
  score: number
  credits: number
  semester: string
}

export interface Payment {
  id: string
  description: string
  amount: number
  currency: string
  status: "paid" | "pending" | "overdue" | "failed"
  dueDate: string
  paidDate?: string
}

export interface Notification {
  id: string
  title: string
  message: string
  type: "info" | "success" | "warning" | "error"
  read: boolean
  createdAt: string
}

// API response wrappers
export interface ApiResponse<T> {
  data: T
  success: boolean
  message?: string
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  page: number
  totalPages: number
  totalItems: number
}
