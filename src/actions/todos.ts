"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { Priority, RepeatType } from "@prisma/client";
import {
  addDays,
  addWeeks,
  addMonths,
  addYears,
} from "date-fns";

// 다음 반복 날짜 계산
function calculateNextDueDate(
  currentDate: Date,
  repeatType: RepeatType
): Date {
  switch (repeatType) {
    case RepeatType.DAILY:
      return addDays(currentDate, 1);
    case RepeatType.WEEKLY:
      return addWeeks(currentDate, 1);
    case RepeatType.MONTHLY:
      return addMonths(currentDate, 1);
    case RepeatType.YEARLY:
      return addYears(currentDate, 1);
    default:
      return currentDate;
  }
}

// 스키마 정의
const todoCreateSchema = z.object({
  title: z.string().min(1, "제목을 입력해주세요").max(200, "제목은 200자 이내로 입력해주세요"),
  description: z.string().max(1000).optional(),
  dueDate: z.string().optional(),
  priority: z.nativeEnum(Priority).optional(),
  repeatType: z.nativeEnum(RepeatType).optional(),
  repeatEnd: z.string().optional(),
  categoryId: z.string().optional(),
});

const todoUpdateSchema = z.object({
  id: z.string(),
  title: z.string().min(1).max(200).optional(),
  description: z.string().max(1000).optional().nullable(),
  dueDate: z.string().optional().nullable(),
  priority: z.nativeEnum(Priority).optional(),
  repeatType: z.nativeEnum(RepeatType).optional().nullable(),
  repeatEnd: z.string().optional().nullable(),
  categoryId: z.string().optional().nullable(),
  completed: z.boolean().optional(),
});

// 할일 생성
export async function createTodo(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    return { success: false, error: "로그인이 필요합니다" };
  }

  const repeatTypeValue = formData.get("repeatType") as string;
  const categoryIdValue = formData.get("categoryId") as string;

  const rawData = {
    title: formData.get("title") as string,
    description: formData.get("description") as string || undefined,
    dueDate: formData.get("dueDate") as string || undefined,
    priority: formData.get("priority") as Priority || undefined,
    repeatType: repeatTypeValue && repeatTypeValue !== "none" ? repeatTypeValue as RepeatType : undefined,
    repeatEnd: formData.get("repeatEnd") as string || undefined,
    categoryId: categoryIdValue && categoryIdValue !== "none" ? categoryIdValue : undefined,
  };

  const validated = todoCreateSchema.safeParse(rawData);
  if (!validated.success) {
    return { success: false, error: validated.error.errors[0].message };
  }

  try {
    const { title, description, dueDate, priority, repeatType, repeatEnd, categoryId } = validated.data;

    await prisma.todo.create({
      data: {
        title,
        description,
        dueDate: dueDate ? new Date(dueDate) : null,
        priority: priority || Priority.MEDIUM,
        repeatType,
        repeatEnd: repeatEnd ? new Date(repeatEnd) : null,
        categoryId: categoryId || null,
        userId: session.user.id,
      },
    });

    revalidatePath("/todos");
    revalidatePath("/dashboard");
    return { success: true };
  } catch (error) {
    console.error("Create todo error:", error);
    return { success: false, error: "할일 생성 중 오류가 발생했습니다" };
  }
}

// 할일 목록 조회
export async function getTodos(filter?: {
  completed?: boolean;
  categoryId?: string;
  priority?: Priority;
  dueDateFrom?: Date;
  dueDateTo?: Date;
  search?: string;
}) {
  const session = await auth();
  if (!session?.user?.id) {
    return [];
  }

  try {
    const where: Record<string, unknown> = {
      userId: session.user.id,
    };

    if (filter?.completed !== undefined) {
      where.completed = filter.completed;
    }
    if (filter?.categoryId) {
      where.categoryId = filter.categoryId;
    }
    if (filter?.priority) {
      where.priority = filter.priority;
    }
    if (filter?.dueDateFrom || filter?.dueDateTo) {
      where.dueDate = {};
      if (filter.dueDateFrom) {
        (where.dueDate as Record<string, Date>).gte = filter.dueDateFrom;
      }
      if (filter.dueDateTo) {
        (where.dueDate as Record<string, Date>).lte = filter.dueDateTo;
      }
    }
    // 검색어 필터
    if (filter?.search) {
      where.OR = [
        { title: { contains: filter.search, mode: "insensitive" } },
        { description: { contains: filter.search, mode: "insensitive" } },
      ];
    }

    const todos = await prisma.todo.findMany({
      where,
      include: {
        category: true,
      },
      orderBy: [
        { completed: "asc" },
        { dueDate: "asc" },
        { priority: "desc" },
        { createdAt: "desc" },
      ],
    });

    return todos;
  } catch (error) {
    console.error("Get todos error:", error);
    return [];
  }
}

// 오늘의 할일 조회
export async function getTodayTodos() {
  const session = await auth();
  if (!session?.user?.id) {
    return [];
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  try {
    const todos = await prisma.todo.findMany({
      where: {
        userId: session.user.id,
        OR: [
          {
            dueDate: {
              gte: today,
              lt: tomorrow,
            },
          },
          {
            dueDate: null,
            completed: false,
          },
        ],
      },
      include: {
        category: true,
      },
      orderBy: [
        { completed: "asc" },
        { priority: "desc" },
        { createdAt: "desc" },
      ],
      take: 10,
    });

    return todos;
  } catch (error) {
    console.error("Get today todos error:", error);
    return [];
  }
}

// 할일 통계 조회
export async function getTodoStats() {
  const session = await auth();
  if (!session?.user?.id) {
    return { total: 0, completed: 0, pending: 0, todayDue: 0 };
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  try {
    const [total, completed, todayDue] = await Promise.all([
      prisma.todo.count({
        where: { userId: session.user.id },
      }),
      prisma.todo.count({
        where: { userId: session.user.id, completed: true },
      }),
      prisma.todo.count({
        where: {
          userId: session.user.id,
          completed: false,
          dueDate: {
            gte: today,
            lt: tomorrow,
          },
        },
      }),
    ]);

    return {
      total,
      completed,
      pending: total - completed,
      todayDue,
    };
  } catch (error) {
    console.error("Get todo stats error:", error);
    return { total: 0, completed: 0, pending: 0, todayDue: 0 };
  }
}

// 할일 수정
export async function updateTodo(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    return { success: false, error: "로그인이 필요합니다" };
  }

  const repeatTypeValue = formData.get("repeatType") as string;
  const categoryIdValue = formData.get("categoryId") as string;

  const rawData = {
    id: formData.get("id") as string,
    title: formData.get("title") as string || undefined,
    description: formData.get("description") as string || undefined,
    dueDate: formData.get("dueDate") as string || undefined,
    priority: formData.get("priority") as Priority || undefined,
    repeatType: repeatTypeValue && repeatTypeValue !== "none" ? repeatTypeValue as RepeatType : null,
    repeatEnd: formData.get("repeatEnd") as string || undefined,
    categoryId: categoryIdValue && categoryIdValue !== "none" ? categoryIdValue : null,
  };

  const validated = todoUpdateSchema.safeParse(rawData);
  if (!validated.success) {
    return { success: false, error: validated.error.errors[0].message };
  }

  try {
    const { id, ...data } = validated.data;

    // 권한 확인
    const todo = await prisma.todo.findUnique({
      where: { id },
      select: { userId: true },
    });

    if (!todo || todo.userId !== session.user.id) {
      return { success: false, error: "권한이 없습니다" };
    }

    const updateData: Record<string, unknown> = {};
    if (data.title !== undefined) updateData.title = data.title;
    if (data.description !== undefined) updateData.description = data.description;
    if (data.dueDate !== undefined) updateData.dueDate = data.dueDate ? new Date(data.dueDate) : null;
    if (data.priority !== undefined) updateData.priority = data.priority;
    if (data.repeatType !== undefined) updateData.repeatType = data.repeatType;
    if (data.repeatEnd !== undefined) updateData.repeatEnd = data.repeatEnd ? new Date(data.repeatEnd) : null;
    if (data.categoryId !== undefined) updateData.categoryId = data.categoryId || null;

    await prisma.todo.update({
      where: { id },
      data: updateData,
    });

    revalidatePath("/todos");
    revalidatePath("/dashboard");
    return { success: true };
  } catch (error) {
    console.error("Update todo error:", error);
    return { success: false, error: "할일 수정 중 오류가 발생했습니다" };
  }
}

// 할일 완료 토글
export async function toggleTodo(id: string) {
  const session = await auth();
  if (!session?.user?.id) {
    return { success: false, error: "로그인이 필요합니다" };
  }

  try {
    const todo = await prisma.todo.findUnique({
      where: { id },
      select: {
        userId: true,
        completed: true,
        title: true,
        description: true,
        dueDate: true,
        priority: true,
        repeatType: true,
        repeatEnd: true,
        categoryId: true,
      },
    });

    if (!todo || todo.userId !== session.user.id) {
      return { success: false, error: "권한이 없습니다" };
    }

    const newCompleted = !todo.completed;

    // 완료로 변경하고, 반복 설정이 있는 경우 다음 할일 생성
    if (newCompleted && todo.repeatType && todo.dueDate) {
      const nextDueDate = calculateNextDueDate(todo.dueDate, todo.repeatType);

      // repeatEnd가 설정되어 있고, 다음 날짜가 종료일을 넘으면 새 할일을 생성하지 않음
      const shouldCreateNext = !todo.repeatEnd || nextDueDate <= todo.repeatEnd;

      if (shouldCreateNext) {
        // 다음 반복 할일 생성
        await prisma.todo.create({
          data: {
            title: todo.title,
            description: todo.description,
            dueDate: nextDueDate,
            priority: todo.priority,
            repeatType: todo.repeatType,
            repeatEnd: todo.repeatEnd,
            categoryId: todo.categoryId,
            userId: session.user.id,
          },
        });
      }
    }

    // 현재 할일 상태 업데이트
    await prisma.todo.update({
      where: { id },
      data: {
        completed: newCompleted,
        completedAt: newCompleted ? new Date() : null,
      },
    });

    revalidatePath("/todos");
    revalidatePath("/dashboard");
    return { success: true, completed: newCompleted };
  } catch (error) {
    console.error("Toggle todo error:", error);
    return { success: false, error: "상태 변경 중 오류가 발생했습니다" };
  }
}

// 할일 삭제
export async function deleteTodo(id: string) {
  const session = await auth();
  if (!session?.user?.id) {
    return { success: false, error: "로그인이 필요합니다" };
  }

  try {
    const todo = await prisma.todo.findUnique({
      where: { id },
      select: { userId: true },
    });

    if (!todo || todo.userId !== session.user.id) {
      return { success: false, error: "권한이 없습니다" };
    }

    await prisma.todo.delete({
      where: { id },
    });

    revalidatePath("/todos");
    revalidatePath("/dashboard");
    return { success: true };
  } catch (error) {
    console.error("Delete todo error:", error);
    return { success: false, error: "할일 삭제 중 오류가 발생했습니다" };
  }
}
