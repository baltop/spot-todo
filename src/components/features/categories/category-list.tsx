"use client";

import { useState } from "react";
import { CategoryItem } from "./category-item";
import { CategoryForm } from "./category-form";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { FolderOpen } from "lucide-react";

interface Category {
  id: string;
  name: string;
  color: string;
  _count?: {
    todos: number;
  };
}

interface CategoryListProps {
  categories: Category[];
  emptyMessage?: string;
}

export function CategoryList({
  categories,
  emptyMessage = "등록된 카테고리가 없습니다",
}: CategoryListProps) {
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);

  const editingCategory = editingCategoryId
    ? categories.find((c) => c.id === editingCategoryId)
    : null;

  if (categories.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <FolderOpen className="h-12 w-12 mx-auto mb-4 opacity-50" />
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <CategoryItem
            key={category.id}
            category={category}
            onEdit={(id) => setEditingCategoryId(id)}
          />
        ))}
      </div>

      <Dialog
        open={!!editingCategoryId}
        onOpenChange={(open) => !open && setEditingCategoryId(null)}
      >
        <DialogContent className="sm:max-w-[400px]">
          {editingCategory && (
            <CategoryForm
              mode="edit"
              category={editingCategory}
              onSuccess={() => setEditingCategoryId(null)}
              onCancel={() => setEditingCategoryId(null)}
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
