"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

const categorySchema = z.object({
  name: z.string().min(1, "이름을 입력해주세요").max(50, "이름은 50자 이내로 입력해주세요"),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/, "올바른 색상 코드를 입력해주세요").optional(),
});

// 카테고리 목록 조회
export async function getCategories() {
  const session = await auth();
  if (!session?.user?.id) {
    return [];
  }

  try {
    const categories = await prisma.category.findMany({
      where: {
        userId: session.user.id,
      },
      orderBy: {
        name: "asc",
      },
    });

    return categories;
  } catch (error) {
    console.error("Get categories error:", error);
    return [];
  }
}

// 카테고리 목록 조회 (할일 개수 포함)
export async function getCategoriesWithCount() {
  const session = await auth();
  if (!session?.user?.id) {
    return [];
  }

  try {
    const categories = await prisma.category.findMany({
      where: {
        userId: session.user.id,
      },
      include: {
        _count: {
          select: { todos: true },
        },
      },
      orderBy: {
        name: "asc",
      },
    });

    return categories;
  } catch (error) {
    console.error("Get categories with count error:", error);
    return [];
  }
}

// 카테고리 생성
export async function createCategory(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    return { success: false, error: "로그인이 필요합니다" };
  }

  const rawData = {
    name: formData.get("name") as string,
    color: formData.get("color") as string || undefined,
  };

  const validated = categorySchema.safeParse(rawData);
  if (!validated.success) {
    return { success: false, error: validated.error.errors[0].message };
  }

  try {
    const { name, color } = validated.data;

    // 중복 확인
    const existing = await prisma.category.findFirst({
      where: {
        name,
        userId: session.user.id,
      },
    });

    if (existing) {
      return { success: false, error: "이미 존재하는 카테고리입니다" };
    }

    await prisma.category.create({
      data: {
        name,
        color: color || "#6366f1",
        userId: session.user.id,
      },
    });

    revalidatePath("/categories");
    revalidatePath("/todos");
    return { success: true };
  } catch (error) {
    console.error("Create category error:", error);
    return { success: false, error: "카테고리 생성 중 오류가 발생했습니다" };
  }
}

// 카테고리 수정
export async function updateCategory(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    return { success: false, error: "로그인이 필요합니다" };
  }

  const id = formData.get("id") as string;
  const rawData = {
    name: formData.get("name") as string,
    color: formData.get("color") as string || undefined,
  };

  const validated = categorySchema.safeParse(rawData);
  if (!validated.success) {
    return { success: false, error: validated.error.errors[0].message };
  }

  try {
    const category = await prisma.category.findUnique({
      where: { id },
      select: { userId: true },
    });

    if (!category || category.userId !== session.user.id) {
      return { success: false, error: "권한이 없습니다" };
    }

    const { name, color } = validated.data;

    await prisma.category.update({
      where: { id },
      data: { name, color },
    });

    revalidatePath("/categories");
    revalidatePath("/todos");
    return { success: true };
  } catch (error) {
    console.error("Update category error:", error);
    return { success: false, error: "카테고리 수정 중 오류가 발생했습니다" };
  }
}

// 카테고리 삭제
export async function deleteCategory(id: string) {
  const session = await auth();
  if (!session?.user?.id) {
    return { success: false, error: "로그인이 필요합니다" };
  }

  try {
    const category = await prisma.category.findUnique({
      where: { id },
      select: { userId: true },
    });

    if (!category || category.userId !== session.user.id) {
      return { success: false, error: "권한이 없습니다" };
    }

    await prisma.category.delete({
      where: { id },
    });

    revalidatePath("/categories");
    revalidatePath("/todos");
    return { success: true };
  } catch (error) {
    console.error("Delete category error:", error);
    return { success: false, error: "카테고리 삭제 중 오류가 발생했습니다" };
  }
}
