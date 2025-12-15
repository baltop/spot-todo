"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Plus } from "lucide-react";
import { TodoForm } from "@/components/features/todos";
import { Category } from "@prisma/client";

interface AddTodoButtonProps {
  categories: Category[];
}

export function AddTodoButton({ categories }: AddTodoButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          새 할일
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <TodoForm
          mode="create"
          categories={categories}
          onSuccess={() => setOpen(false)}
          onCancel={() => setOpen(false)}
        />
      </DialogContent>
    </Dialog>
  );
}
