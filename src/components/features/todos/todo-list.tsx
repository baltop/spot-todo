"use client";

import { useState } from "react";
import { TodoItem } from "./todo-item";
import { TodoForm } from "./todo-form";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ListTodo } from "lucide-react";
import { Priority, RepeatType, Category } from "@prisma/client";

interface Todo {
  id: string;
  title: string;
  description: string | null;
  completed: boolean;
  dueDate: Date | null;
  priority: Priority;
  repeatType: RepeatType | null;
  repeatEnd: Date | null;
  category: Category | null;
  categoryId: string | null;
}

interface TodoListProps {
  todos: Todo[];
  categories?: Category[];
  emptyMessage?: string;
}

export function TodoList({
  todos,
  categories = [],
  emptyMessage = "등록된 할일이 없습니다",
}: TodoListProps) {
  const [editingTodoId, setEditingTodoId] = useState<string | null>(null);

  const editingTodo = editingTodoId
    ? todos.find((t) => t.id === editingTodoId)
    : null;

  if (todos.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <ListTodo className="h-12 w-12 mx-auto mb-4 opacity-50" />
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-2">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onEdit={(id) => setEditingTodoId(id)}
          />
        ))}
      </div>

      <Dialog
        open={!!editingTodoId}
        onOpenChange={(open) => !open && setEditingTodoId(null)}
      >
        <DialogContent className="sm:max-w-[500px]">
          {editingTodo && (
            <TodoForm
              mode="edit"
              todo={editingTodo}
              categories={categories}
              onSuccess={() => setEditingTodoId(null)}
              onCancel={() => setEditingTodoId(null)}
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
