"use client";

import { useState } from "react";
import { format } from "date-fns";
import { ko } from "date-fns/locale";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Calendar,
  MoreHorizontal,
  Pencil,
  Trash2,
  Repeat,
  Flag,
} from "lucide-react";
import { toggleTodo, deleteTodo } from "@/actions/todos";
import { cn } from "@/lib/utils";
import { Priority, RepeatType, Category } from "@prisma/client";

interface TodoItemProps {
  todo: {
    id: string;
    title: string;
    description: string | null;
    completed: boolean;
    dueDate: Date | null;
    priority: Priority;
    repeatType: RepeatType | null;
    category: Category | null;
  };
  onEdit?: (id: string) => void;
}

const priorityConfig = {
  HIGH: { label: "높음", color: "text-red-500", bgColor: "bg-red-50" },
  MEDIUM: { label: "중간", color: "text-yellow-500", bgColor: "bg-yellow-50" },
  LOW: { label: "낮음", color: "text-blue-500", bgColor: "bg-blue-50" },
};

const repeatConfig = {
  DAILY: "매일",
  WEEKLY: "매주",
  MONTHLY: "매월",
  YEARLY: "매년",
};

export function TodoItem({ todo, onEdit }: TodoItemProps) {
  const [isLoading, setIsLoading] = useState(false);
  const priority = priorityConfig[todo.priority];

  async function handleToggle() {
    setIsLoading(true);
    await toggleTodo(todo.id);
    setIsLoading(false);
  }

  async function handleDelete() {
    if (!confirm("이 할일을 삭제하시겠습니까?")) return;
    setIsLoading(true);
    await deleteTodo(todo.id);
    setIsLoading(false);
  }

  const isOverdue =
    todo.dueDate &&
    !todo.completed &&
    new Date(todo.dueDate) < new Date(new Date().setHours(0, 0, 0, 0));

  return (
    <div
      className={cn(
        "group flex items-start gap-3 p-4 rounded-lg border transition-colors",
        todo.completed
          ? "bg-muted/50 opacity-60"
          : "bg-card hover:bg-accent/50",
        isOverdue && !todo.completed && "border-red-200 bg-red-50/50"
      )}
    >
      <Checkbox
        checked={todo.completed}
        onCheckedChange={handleToggle}
        disabled={isLoading}
        className="mt-1"
      />

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <p
              className={cn(
                "font-medium truncate",
                todo.completed && "line-through text-muted-foreground"
              )}
            >
              {todo.title}
            </p>
            {todo.description && (
              <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                {todo.description}
              </p>
            )}
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onEdit?.(todo.id)}>
                <Pencil className="mr-2 h-4 w-4" />
                수정
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={handleDelete}
                className="text-red-600"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                삭제
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex flex-wrap items-center gap-2 mt-2">
          {todo.category && (
            <Badge
              variant="outline"
              style={{
                borderColor: todo.category.color,
                color: todo.category.color,
              }}
            >
              {todo.category.name}
            </Badge>
          )}

          {todo.priority !== "MEDIUM" && (
            <Badge variant="outline" className={cn(priority.color)}>
              <Flag className="mr-1 h-3 w-3" />
              {priority.label}
            </Badge>
          )}

          {todo.dueDate && (
            <Badge
              variant="outline"
              className={cn(isOverdue && "border-red-500 text-red-500")}
            >
              <Calendar className="mr-1 h-3 w-3" />
              {format(new Date(todo.dueDate), "M월 d일 (EEE)", { locale: ko })}
            </Badge>
          )}

          {todo.repeatType && (
            <Badge variant="outline" className="text-purple-500">
              <Repeat className="mr-1 h-3 w-3" />
              {repeatConfig[todo.repeatType]}
            </Badge>
          )}
        </div>
      </div>
    </div>
  );
}
