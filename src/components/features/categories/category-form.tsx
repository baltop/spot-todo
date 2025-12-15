"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Loader2 } from "lucide-react";
import { createCategory, updateCategory } from "@/actions/categories";
import { cn } from "@/lib/utils";

interface CategoryFormProps {
  mode: "create" | "edit";
  category?: {
    id: string;
    name: string;
    color: string;
  };
  onSuccess?: () => void;
  onCancel?: () => void;
}

const colorOptions = [
  { name: "인디고", value: "#6366f1" },
  { name: "레드", value: "#ef4444" },
  { name: "오렌지", value: "#f97316" },
  { name: "앰버", value: "#f59e0b" },
  { name: "그린", value: "#22c55e" },
  { name: "틸", value: "#14b8a6" },
  { name: "시안", value: "#06b6d4" },
  { name: "블루", value: "#3b82f6" },
  { name: "바이올렛", value: "#8b5cf6" },
  { name: "퍼플", value: "#a855f7" },
  { name: "핑크", value: "#ec4899" },
  { name: "로즈", value: "#f43f5e" },
];

export function CategoryForm({
  mode,
  category,
  onSuccess,
  onCancel,
}: CategoryFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState(
    category?.color || colorOptions[0].value
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    formData.set("color", selectedColor);

    if (mode === "edit" && category) {
      formData.set("id", category.id);
    }

    const result =
      mode === "create"
        ? await createCategory(formData)
        : await updateCategory(formData);

    setLoading(false);

    if (result.success) {
      onSuccess?.();
    } else {
      setError(result.error || "오류가 발생했습니다");
    }
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle>
          {mode === "create" ? "새 카테고리" : "카테고리 수정"}
        </DialogTitle>
      </DialogHeader>

      <form onSubmit={handleSubmit} className="space-y-4 mt-4">
        {error && (
          <div className="p-3 text-sm text-red-500 bg-red-50 rounded-md">
            {error}
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="name">이름 *</Label>
          <Input
            id="name"
            name="name"
            placeholder="카테고리 이름"
            defaultValue={category?.name}
            required
            maxLength={50}
          />
        </div>

        <div className="space-y-2">
          <Label>색상</Label>
          <div className="grid grid-cols-6 gap-2">
            {colorOptions.map((color) => (
              <button
                key={color.value}
                type="button"
                onClick={() => setSelectedColor(color.value)}
                className={cn(
                  "w-full aspect-square rounded-lg transition-all",
                  selectedColor === color.value
                    ? "ring-2 ring-offset-2 ring-primary scale-110"
                    : "hover:scale-105"
                )}
                style={{ backgroundColor: color.value }}
                title={color.name}
              />
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            선택된 색상: {colorOptions.find(c => c.value === selectedColor)?.name}
          </p>
        </div>

        <div className="flex justify-end gap-2 pt-4">
          {onCancel && (
            <Button type="button" variant="outline" onClick={onCancel}>
              취소
            </Button>
          )}
          <Button type="submit" disabled={loading}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {mode === "create" ? "추가" : "저장"}
          </Button>
        </div>
      </form>
    </>
  );
}
