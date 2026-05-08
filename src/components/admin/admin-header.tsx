"use client";

import {
  Bell,
  ChevronRight,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
} from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export type HeaderBreadcrumb = {
  label: string;
  href?: string;
};

type AdminHeaderProps = {
  title: string;
  breadcrumbs?: HeaderBreadcrumb[];
  mobileNavigation?: ReactNode;
  isSidebarCollapsed?: boolean;
  onSidebarToggle?: () => void;
};

export function AdminHeader({
  title,
  breadcrumbs = [],
  mobileNavigation,
  isSidebarCollapsed = false,
  onSidebarToggle,
}: AdminHeaderProps) {
  const sidebarToggleLabel = isSidebarCollapsed ? "展开菜单栏" : "折叠菜单栏";

  return (
    <header className="flex h-auto shrink-0 items-center justify-between gap-3 border-border border-b bg-white px-4 py-3 backdrop-blur dark:bg-card md:px-6 xl:px-8">
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        {mobileNavigation ? (
          <Sheet>
            <SheetTrigger asChild>
              <Button
                aria-label="打开菜单"
                className="lg:hidden"
                size="icon"
                type="button"
                variant="outline"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent className="w-[304px] p-0" side="left">
              <SheetHeader className="sr-only">
                <SheetTitle>导航菜单</SheetTitle>
                <SheetDescription>Aurora 后台管理系统导航</SheetDescription>
              </SheetHeader>
              {mobileNavigation}
            </SheetContent>
          </Sheet>
        ) : null}

        {onSidebarToggle ? (
          <Button
            aria-label={sidebarToggleLabel}
            className="hidden size-11 rounded-xl lg:inline-flex"
            title={sidebarToggleLabel}
            type="button"
            variant="outline"
            onClick={onSidebarToggle}
          >
            {isSidebarCollapsed ? (
              <PanelLeftOpen className="size-4 text-muted-foreground" />
            ) : (
              <PanelLeftClose className="size-4 text-muted-foreground" />
            )}
          </Button>
        ) : null}

        <div className="min-w-0">
          {breadcrumbs.length > 0 ? (
            <nav
              aria-label="面包屑"
              className="mb-1 flex min-w-0 items-center text-muted-foreground text-xs"
            >
              <ol className="flex min-w-0 items-center gap-1">
                {breadcrumbs.map((item, index) => {
                  const isCurrent = index === breadcrumbs.length - 1;

                  return (
                    <li
                      className="flex min-w-0 items-center gap-1"
                      key={item.label}
                    >
                      {index > 0 ? (
                        <ChevronRight
                          aria-hidden="true"
                          className="size-3.5 shrink-0"
                          strokeWidth={1.8}
                        />
                      ) : null}
                      {item.href && !isCurrent ? (
                        <Link
                          className="truncate transition-colors hover:text-foreground"
                          href={item.href}
                        >
                          {item.label}
                        </Link>
                      ) : (
                        <span
                          aria-current={isCurrent ? "page" : undefined}
                          className={cn(
                            "truncate",
                            isCurrent && "font-medium text-foreground",
                          )}
                        >
                          {item.label}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ol>
            </nav>
          ) : null}
          <h1 className="truncate font-bold text-foreground text-xl sm:text-2xl sm:leading-8">
            {title}
          </h1>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <div className="hidden h-11 w-[220px] items-center gap-3 rounded-xl border border-border bg-muted px-4 text-muted-foreground text-sm md:flex xl:w-[320px]">
          <Search className="size-4" strokeWidth={1.8} />
          <span>搜索订单、用户、商品</span>
        </div>
        <Button
          className="hidden h-11 gap-2 rounded-xl sm:inline-flex"
          type="button"
          variant="outline"
        >
          <Bell className="size-4 text-muted-foreground" />
          通知
        </Button>
        <Button
          aria-label="搜索"
          className="md:hidden"
          size="icon"
          type="button"
          variant="outline"
        >
          <Search className="size-4" />
        </Button>
        <ThemeToggle />
      </div>
    </header>
  );
}
