"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Pencil, Trash2, FolderOpen } from "lucide-react";
import { deleteCategory } from "@/actions/categories";
import { cn } from "@/lib/utils";

interface CategoryItemProps {
  category: {
    id: string;
    name: string;
    color: string;
    _count?: {
      todos: number;
    };
  };
  onEdit?: (id: string) => void;
}

export function CategoryItem({ category, onEdit }: CategoryItemProps) {
  const [isLoading, setIsLoading] = useState(false);

  async function handleDelete() {
    if (!confirm(`"${category.name}" 카테고리를 삭제하시겠습니까?\n해당 카테고리의 할일은 삭제되지 않습니다.`)) {
      return;
    }
    setIsLoading(true);
    await deleteCategory(category.id);
    setIsLoading(false);
  }

  const todoCount = category._count?.todos || 0;

  return (
    <div
      className={cn(
        "group flex items-center justify-between p-4 rounded-lg border bg-card transition-colors hover:bg-accent/50",
        isLoading && "opacity-50"
      )}
    >
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: `${category.color}20` }}
        >
          <FolderOpen
            className="h-5 w-5"
            style={{ color: category.color }}
          />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <p className="font-medium">{category.name}</p>
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: category.color }}
            />
          </div>
          <p className="text-sm text-muted-foreground">
            {todoCount}개의 할일
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Badge variant="secondary">{todoCount}</Badge>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
              disabled={isLoading}
            >
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onEdit?.(category.id)}>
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
    </div>
  );
}
