import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCategoriesWithCount } from "@/actions/categories";
import { CategoryList } from "@/components/features/categories";
import { AddCategoryButton } from "./add-category-button";

export default async function CategoriesPage() {
  const categories = await getCategoriesWithCount();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">카테고리</h1>
          <p className="text-muted-foreground mt-1">
            할일을 체계적으로 분류하세요
          </p>
        </div>
        <AddCategoryButton />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            카테고리 목록
            {categories.length > 0 && (
              <span className="ml-2 text-sm font-normal text-muted-foreground">
                ({categories.length}개)
              </span>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <CategoryList
            categories={categories}
            emptyMessage="등록된 카테고리가 없습니다. 카테고리를 만들어 할일을 분류해보세요!"
          />
        </CardContent>
      </Card>
    </div>
  );
}
