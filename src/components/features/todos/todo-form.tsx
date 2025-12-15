"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CalendarIcon, Loader2 } from "lucide-react";
import { createTodo, updateTodo } from "@/actions/todos";
import { cn } from "@/lib/utils";
import { Priority, RepeatType, Category } from "@prisma/client";

interface TodoFormProps {
  mode: "create" | "edit";
  todo?: {
    id: string;
    title: string;
    description: string | null;
    dueDate: Date | null;
    priority: Priority;
    repeatType: RepeatType | null;
    repeatEnd: Date | null;
    categoryId: string | null;
  };
  categories?: Category[];
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function TodoForm({
  mode,
  todo,
  categories = [],
  onSuccess,
  onCancel,
}: TodoFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [date, setDate] = useState<Date | undefined>(
    todo?.dueDate ? new Date(todo.dueDate) : undefined
  );
  const [repeatEndDate, setRepeatEndDate] = useState<Date | undefined>(
    todo?.repeatEnd ? new Date(todo.repeatEnd) : undefined
  );
  const [repeatType, setRepeatType] = useState<string>(
    todo?.repeatType || "none"
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    if (date) {
      formData.set("dueDate", date.toISOString());
    }
    if (repeatEndDate && repeatType !== "none") {
      formData.set("repeatEnd", repeatEndDate.toISOString());
    }

    if (mode === "edit" && todo) {
      formData.set("id", todo.id);
    }

    const result =
      mode === "create"
        ? await createTodo(formData)
        : await updateTodo(formData);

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
          {mode === "create" ? "새 할일 추가" : "할일 수정"}
        </DialogTitle>
      </DialogHeader>

      <form onSubmit={handleSubmit} className="space-y-4 mt-4">
        {error && (
          <div className="p-3 text-sm text-red-500 bg-red-50 rounded-md">
            {error}
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="title">제목 *</Label>
          <Input
            id="title"
            name="title"
            placeholder="할일을 입력하세요"
            defaultValue={todo?.title}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">설명</Label>
          <Input
            id="description"
            name="description"
            placeholder="상세 설명 (선택)"
            defaultValue={todo?.description || ""}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>마감일</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !date && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "yyyy-MM-dd") : "날짜 선택"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          <div className="space-y-2">
            <Label htmlFor="priority">우선순위</Label>
            <Select name="priority" defaultValue={todo?.priority || "MEDIUM"}>
              <SelectTrigger>
                <SelectValue placeholder="우선순위" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="HIGH">높음</SelectItem>
                <SelectItem value="MEDIUM">중간</SelectItem>
                <SelectItem value="LOW">낮음</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="repeatType">반복</Label>
            <Select
              name="repeatType"
              value={repeatType}
              onValueChange={setRepeatType}
            >
              <SelectTrigger>
                <SelectValue placeholder="반복 설정" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">반복 안함</SelectItem>
                <SelectItem value="DAILY">매일</SelectItem>
                <SelectItem value="WEEKLY">매주</SelectItem>
                <SelectItem value="MONTHLY">매월</SelectItem>
                <SelectItem value="YEARLY">매년</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="categoryId">카테고리</Label>
            <Select
              name="categoryId"
              defaultValue={todo?.categoryId || "none"}
            >
              <SelectTrigger>
                <SelectValue placeholder="카테고리" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">없음</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: category.color }}
                      />
                      {category.name}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {repeatType !== "none" && (
          <div className="space-y-2">
            <Label>반복 종료일 (선택)</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !repeatEndDate && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {repeatEndDate
                    ? format(repeatEndDate, "yyyy-MM-dd")
                    : "종료일 없음 (무한 반복)"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={repeatEndDate}
                  onSelect={setRepeatEndDate}
                  initialFocus
                  disabled={(date) => date < new Date()}
                />
              </PopoverContent>
            </Popover>
            {repeatEndDate && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="text-xs text-muted-foreground"
                onClick={() => setRepeatEndDate(undefined)}
              >
                종료일 제거
              </Button>
            )}
          </div>
        )}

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
