"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  ListTodo,
  FolderOpen,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const navigation = [
  {
    name: "대시보드",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "모든 할일",
    href: "/todos",
    icon: ListTodo,
  },
  {
    name: "카테고리",
    href: "/categories",
    icon: FolderOpen,
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex w-64 flex-col border-r bg-muted/30 min-h-[calc(100vh-3.5rem)]">
      <div className="p-4">
        <Link href="/todos">
          <Button className="w-full justify-start gap-2">
            <Plus className="h-4 w-4" />
            새 할일 추가
          </Button>
        </Link>
      </div>

      <nav className="flex-1 px-2 pb-4 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t">
        <p className="text-xs text-muted-foreground text-center">
          SpotTodo v0.1.0
        </p>
      </div>
    </aside>
  );
}
