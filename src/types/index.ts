import { Priority, RepeatType } from "@prisma/client";

// Todo 관련 타입
export interface TodoCreateInput {
  title: string;
  description?: string;
  dueDate?: Date;
  priority?: Priority;
  repeatType?: RepeatType;
  repeatEnd?: Date;
  categoryId?: string;
}

export interface TodoUpdateInput {
  title?: string;
  description?: string;
  completed?: boolean;
  dueDate?: Date | null;
  priority?: Priority;
  repeatType?: RepeatType | null;
  repeatEnd?: Date | null;
  categoryId?: string | null;
}

// Category 관련 타입
export interface CategoryCreateInput {
  name: string;
  color?: string;
}

export interface CategoryUpdateInput {
  name?: string;
  color?: string;
}

// 필터 및 정렬 타입
export type TodoFilter = "all" | "active" | "completed" | "today" | "upcoming";
export type TodoSortBy = "createdAt" | "dueDate" | "priority" | "title";
export type SortOrder = "asc" | "desc";

// API 응답 타입
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
