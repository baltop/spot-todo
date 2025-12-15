import { Suspense } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getTodos } from "@/actions/todos";
import { getCategories } from "@/actions/categories";
import { TodoList, TodoFilter } from "@/components/features/todos";
import { AddTodoButton } from "./add-todo-button";
import { Priority } from "@prisma/client";

interface TodosPageProps {
  searchParams: Promise<{
    status?: string;
    categoryId?: string;
    priority?: string;
    search?: string;
  }>;
}

export default async function TodosPage({ searchParams }: TodosPageProps) {
  const params = await searchParams;
  const categories = await getCategories();

  // 필터 조건 구성
  const filter: {
    completed?: boolean;
    categoryId?: string;
    priority?: Priority;
    search?: string;
  } = {};

  if (params.status === "completed") {
    filter.completed = true;
  } else if (params.status === "pending") {
    filter.completed = false;
  }

  if (params.categoryId && params.categoryId !== "all") {
    filter.categoryId = params.categoryId;
  }

  if (params.priority && params.priority !== "all") {
    filter.priority = params.priority as Priority;
  }

  if (params.search) {
    filter.search = params.search;
  }

  const todos = await getTodos(Object.keys(filter).length > 0 ? filter : undefined);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">모든 할일</h1>
          <p className="text-muted-foreground mt-1">
            등록된 모든 할일을 확인하세요
          </p>
        </div>
        <AddTodoButton categories={categories} />
      </div>

      <Card>
        <CardHeader className="space-y-4">
          <CardTitle>할일 목록</CardTitle>
          <Suspense fallback={<div className="h-10" />}>
            <TodoFilter categories={categories} />
          </Suspense>
        </CardHeader>
        <CardContent>
          <TodoList
            todos={todos}
            categories={categories}
            emptyMessage={
              Object.keys(filter).length > 0
                ? "조건에 맞는 할일이 없습니다."
                : "등록된 할일이 없습니다. 위의 '새 할일' 버튼을 클릭하여 추가해보세요!"
            }
          />
        </CardContent>
      </Card>
    </div>
  );
}
