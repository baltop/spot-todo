import { auth } from "@/auth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Clock, ListTodo, CalendarDays } from "lucide-react";
import { getTodoStats, getTodayTodos } from "@/actions/todos";
import { getCategories } from "@/actions/categories";
import { TodoList } from "@/components/features/todos";
import { AddTodoButton } from "../todos/add-todo-button";

export default async function DashboardPage() {
  const session = await auth();
  const [stats, todayTodos, categories] = await Promise.all([
    getTodoStats(),
    getTodayTodos(),
    getCategories(),
  ]);

  const completionRate = stats.total > 0
    ? Math.round((stats.completed / stats.total) * 100)
    : 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            안녕하세요, {session?.user?.name || "사용자"}님!
          </h1>
          <p className="text-muted-foreground mt-1">
            오늘의 할일을 확인하세요
          </p>
        </div>
        <AddTodoButton categories={categories} />
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">전체 할일</CardTitle>
            <ListTodo className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">총 등록된 할일</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">완료</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.completed}</div>
            <p className="text-xs text-muted-foreground">
              완료율 {completionRate}%
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">진행 중</CardTitle>
            <Clock className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.pending}</div>
            <p className="text-xs text-muted-foreground">남은 할일</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">오늘 마감</CardTitle>
            <CalendarDays className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.todayDue}</div>
            <p className="text-xs text-muted-foreground">오늘까지 완료</p>
          </CardContent>
        </Card>
      </div>

      {/* Progress Bar */}
      {stats.total > 0 && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">전체 진행률</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <div className="flex-1 h-3 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-500"
                  style={{ width: `${completionRate}%` }}
                />
              </div>
              <span className="text-sm font-medium">{completionRate}%</span>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Today's Todos */}
      <Card>
        <CardHeader>
          <CardTitle>오늘의 할일</CardTitle>
        </CardHeader>
        <CardContent>
          <TodoList
            todos={todayTodos}
            categories={categories}
            emptyMessage="오늘 할일이 없습니다. 새로운 할일을 추가해보세요!"
          />
        </CardContent>
      </Card>
    </div>
  );
}
