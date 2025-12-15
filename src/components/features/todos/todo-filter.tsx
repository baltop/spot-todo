"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { X, Search } from "lucide-react";
import { Category } from "@prisma/client";

interface TodoFilterProps {
  categories: Category[];
}

export function TodoFilter({ categories }: TodoFilterProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const status = searchParams.get("status") || "all";
  const categoryId = searchParams.get("categoryId") || "all";
  const priority = searchParams.get("priority") || "all";
  const search = searchParams.get("search") || "";

  const [searchInput, setSearchInput] = useState(search);

  // URL의 search 파라미터가 변경되면 input 값도 업데이트
  useEffect(() => {
    setSearchInput(search);
  }, [search]);

  const hasActiveFilters = status !== "all" || categoryId !== "all" || priority !== "all" || search !== "";

  function updateFilter(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());

    if (value === "all") {
      params.delete(key);
    } else {
      params.set(key, value);
    }

    router.push(`/todos?${params.toString()}`);
  }

  function clearFilters() {
    setSearchInput("");
    router.push("/todos");
  }

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    updateFilter("search", searchInput.trim());
  }

  const selectedCategory = categories.find((c) => c.id === categoryId);

  return (
    <div className="space-y-4">
      {/* 검색 입력 */}
      <form onSubmit={handleSearch} className="flex gap-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="할일 검색..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="pl-9"
          />
        </div>
        <Button type="submit" variant="secondary" size="default">
          검색
        </Button>
      </form>

      <div className="flex flex-wrap items-center gap-3">
        {/* 상태 필터 */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">상태:</span>
          <Select value={status} onValueChange={(v) => updateFilter("status", v)}>
            <SelectTrigger className="w-[120px]">
              <SelectValue placeholder="전체" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">전체</SelectItem>
              <SelectItem value="pending">진행중</SelectItem>
              <SelectItem value="completed">완료</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* 카테고리 필터 */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">카테고리:</span>
          <Select value={categoryId} onValueChange={(v) => updateFilter("categoryId", v)}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="전체" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">전체</SelectItem>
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

        {/* 우선순위 필터 */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">우선순위:</span>
          <Select value={priority} onValueChange={(v) => updateFilter("priority", v)}>
            <SelectTrigger className="w-[120px]">
              <SelectValue placeholder="전체" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">전체</SelectItem>
              <SelectItem value="HIGH">높음</SelectItem>
              <SelectItem value="MEDIUM">중간</SelectItem>
              <SelectItem value="LOW">낮음</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* 필터 초기화 */}
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="text-muted-foreground"
          >
            <X className="h-4 w-4 mr-1" />
            필터 초기화
          </Button>
        )}
      </div>

      {/* 활성 필터 뱃지 */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted-foreground">적용된 필터:</span>
          {search && (
            <Badge variant="secondary">
              검색: &quot;{search}&quot;
              <button
                onClick={() => {
                  setSearchInput("");
                  updateFilter("search", "");
                }}
                className="ml-1 hover:text-destructive"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {status !== "all" && (
            <Badge variant="secondary">
              {status === "pending" ? "진행중" : "완료"}
              <button
                onClick={() => updateFilter("status", "all")}
                className="ml-1 hover:text-destructive"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {selectedCategory && (
            <Badge
              variant="secondary"
              style={{ borderColor: selectedCategory.color }}
            >
              <div
                className="w-2 h-2 rounded-full mr-1"
                style={{ backgroundColor: selectedCategory.color }}
              />
              {selectedCategory.name}
              <button
                onClick={() => updateFilter("categoryId", "all")}
                className="ml-1 hover:text-destructive"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {priority !== "all" && (
            <Badge variant="secondary">
              우선순위: {priority === "HIGH" ? "높음" : priority === "MEDIUM" ? "중간" : "낮음"}
              <button
                onClick={() => updateFilter("priority", "all")}
                className="ml-1 hover:text-destructive"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
        </div>
      )}
    </div>
  );
}
