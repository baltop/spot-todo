"use client";

import { useEffect, useCallback, useState } from "react";
import { useNotifications } from "@/hooks/use-notifications";
import { Bell, BellRing, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { formatDistanceToNow } from "date-fns";
import { ko } from "date-fns/locale";

interface Todo {
  id: string;
  title: string;
  dueDate: Date | null;
  completed: boolean;
}

interface NotificationProviderProps {
  todos: Todo[];
}

interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: "overdue" | "today" | "upcoming";
  todoId: string;
  createdAt: Date;
}

export function NotificationProvider({ todos }: NotificationProviderProps) {
  const { isSupported, permission, requestPermission, sendNotification } =
    useNotifications();
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [hasChecked, setHasChecked] = useState(false);

  const checkDueDates = useCallback(() => {
    if (hasChecked) return;

    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const newNotifications: AppNotification[] = [];

    todos.forEach((todo) => {
      if (todo.completed || !todo.dueDate) return;

      const dueDate = new Date(todo.dueDate);
      const dueDateOnly = new Date(
        dueDate.getFullYear(),
        dueDate.getMonth(),
        dueDate.getDate()
      );

      if (dueDateOnly < today) {
        // 기한 초과
        newNotifications.push({
          id: `overdue-${todo.id}`,
          title: "기한 초과",
          message: `"${todo.title}" 마감일이 지났습니다.`,
          type: "overdue",
          todoId: todo.id,
          createdAt: now,
        });
      } else if (dueDateOnly.getTime() === today.getTime()) {
        // 오늘 마감
        newNotifications.push({
          id: `today-${todo.id}`,
          title: "오늘 마감",
          message: `"${todo.title}" 오늘까지 완료해야 합니다.`,
          type: "today",
          todoId: todo.id,
          createdAt: now,
        });
      }
    });

    if (newNotifications.length > 0) {
      setNotifications(newNotifications);

      // 브라우저 알림 보내기
      if (permission === "granted") {
        const overdueCount = newNotifications.filter(
          (n) => n.type === "overdue"
        ).length;
        const todayCount = newNotifications.filter(
          (n) => n.type === "today"
        ).length;

        let notificationBody = "";
        if (overdueCount > 0) {
          notificationBody += `기한 초과: ${overdueCount}개`;
        }
        if (todayCount > 0) {
          if (notificationBody) notificationBody += ", ";
          notificationBody += `오늘 마감: ${todayCount}개`;
        }

        sendNotification("SpotTodo 알림", {
          body: notificationBody,
          tag: "due-date-reminder",
        });
      }
    }

    setHasChecked(true);
  }, [todos, hasChecked, permission, sendNotification]);

  useEffect(() => {
    checkDueDates();
  }, [checkDueDates]);

  const clearNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const getTypeColor = (type: AppNotification["type"]) => {
    switch (type) {
      case "overdue":
        return "text-red-500 bg-red-50 dark:bg-red-950";
      case "today":
        return "text-orange-500 bg-orange-50 dark:bg-orange-950";
      case "upcoming":
        return "text-blue-500 bg-blue-50 dark:bg-blue-950";
    }
  };

  const getTypeLabel = (type: AppNotification["type"]) => {
    switch (type) {
      case "overdue":
        return "기한 초과";
      case "today":
        return "오늘 마감";
      case "upcoming":
        return "곧 마감";
    }
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          {notifications.length > 0 ? (
            <>
              <BellRing className="h-5 w-5" />
              <Badge
                variant="destructive"
                className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
              >
                {notifications.length}
              </Badge>
            </>
          ) : (
            <Bell className="h-5 w-5" />
          )}
          <span className="sr-only">알림</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80" align="end">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold">알림</h4>
            {notifications.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                className="text-xs text-muted-foreground"
                onClick={clearAllNotifications}
              >
                모두 지우기
              </Button>
            )}
          </div>

          {!isSupported && (
            <p className="text-sm text-muted-foreground">
              이 브라우저는 알림을 지원하지 않습니다.
            </p>
          )}

          {isSupported && permission === "default" && (
            <div className="p-3 bg-muted rounded-lg">
              <p className="text-sm mb-2">
                마감일 알림을 받으시겠습니까?
              </p>
              <Button size="sm" onClick={requestPermission}>
                알림 허용
              </Button>
            </div>
          )}

          {isSupported && permission === "denied" && (
            <p className="text-sm text-muted-foreground">
              알림이 차단되어 있습니다. 브라우저 설정에서 허용해주세요.
            </p>
          )}

          {notifications.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">
              새로운 알림이 없습니다.
            </p>
          ) : (
            <div className="space-y-2 max-h-[300px] overflow-y-auto">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-3 rounded-lg ${getTypeColor(notification.type)}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="text-xs">
                          {getTypeLabel(notification.type)}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {formatDistanceToNow(notification.createdAt, {
                            addSuffix: true,
                            locale: ko,
                          })}
                        </span>
                      </div>
                      <p className="text-sm font-medium truncate">
                        {notification.message}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 shrink-0"
                      onClick={() => clearNotification(notification.id)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
