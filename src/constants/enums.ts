// src/constants/enums.ts

// Roles de usuários
export enum UserRole {
  ADMIN = "admin",
  INSTRUCTOR = "instructor",
  STUDENT = "student",
}

// Status de curso, módulo, quiz set
export enum Status {
  DRAFT = "draft",
  PUBLISHED = "published",
  ARCHIVED = "archived",
  COMPLETED = "completed",
}

// Estados de aulas (WatchHistory)
export enum LessonState {
  NOT_STARTED = "not_started",
  IN_PROGRESS = "in_progress",
  COMPLETED = "completed",
}

// Métodos de matrícula
export enum EnrollmentMethod {
  ONLINE = "online",
  OFFLINE = "offline",
  MANUAL = "manual",
}

// Tipos de acesso a aulas
export enum AccessType {
  FREE = "free",
  PAID = "paid",
  RESTRICTED = "restricted",
}

// Status de quizzes
export enum QuizStatus {
  DRAFT = "draft",
  PUBLISHED = "published",
  ARCHIVED = "archived",
}

// Tipos de conteúdo de avaliação
export enum AssessmentType {
  QUIZ = "quiz",
  ASSIGNMENT = "assignment",
}

// Ratings (1–5)
export enum Rating {
  ONE = 1,
  TWO,
  THREE,
  FOUR,
  FIVE,
}
