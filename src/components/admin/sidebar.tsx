"use client";

import { ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import Aurora from "@/assets/aurora.png";
import UserAvatar from "@/assets/avatar.png";
import { navigation } from "@/components/admin/data";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type SidebarProps = {
  className?: string;
  collapsed?: boolean;
  inSheet?: boolean;
};

export function AppSidebar({
  className,
  collapsed = false,
  inSheet = false,
}: SidebarProps) {
  const isCollapsed = collapsed && !inSheet;
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "flex h-svh shrink-0 flex-col border-border border-r bg-sidebar transition-[width] duration-200 ease-out",
        isCollapsed ? "w-[88px]" : "w-[264px]",
        inSheet && "h-full w-full border-r-0",
        className,
      )}
    >
      <div
        className={cn(
          "flex items-center gap-3 px-6 pt-6 pb-8",
          isCollapsed && "justify-center px-4",
        )}
      >
        <Image
          alt="Aurora"
          className="size-10 object-contain"
          height={40}
          priority
          src={Aurora}
          width={40}
        />
        <span
          className={cn(
            "font-bold text-[26px] text-foreground",
            isCollapsed && "sr-only",
          )}
        >
          Aurora
        </span>
      </div>

      <nav
        className={cn("flex flex-1 flex-col gap-2 px-4", isCollapsed && "px-3")}
      >
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(`${item.href}/`));

          return (
            <Button
              asChild
              aria-label={isCollapsed ? item.label : undefined}
              className={cn(
                "relative h-12 justify-start gap-3 rounded-xl px-4 text-sm",
                isCollapsed && "justify-center px-0",
                isActive
                  ? "bg-secondary font-semibold text-primary hover:bg-secondary"
                  : "text-sidebar-foreground hover:bg-muted hover:text-foreground",
              )}
              key={item.label}
              title={isCollapsed ? item.label : undefined}
              variant="ghost"
            >
              <Link href={item.href}>
                {isActive ? (
                  <span
                    className={cn(
                      "-left-4 absolute top-[-8px] h-16 w-1 rounded-r-full bg-primary",
                      isCollapsed && "-left-3",
                    )}
                  />
                ) : null}
                <Icon className="size-[18px]" strokeWidth={1.8} />
                <span className={cn(isCollapsed && "sr-only")}>
                  {item.label}
                </span>
                {item.badge ? (
                  isCollapsed ? (
                    <span className="absolute top-2 right-2 size-2 rounded-full bg-destructive" />
                  ) : (
                    <span className="ml-auto rounded-full bg-destructive px-1.5 py-0.5 text-[10px] font-bold leading-none text-white">
                      {item.badge}
                    </span>
                  )
                ) : null}
              </Link>
            </Button>
          );
        })}
      </nav>

      <div
        className={cn(
          "mx-5 mb-5 border-border border-t pt-5",
          isCollapsed && "mx-3",
        )}
      >
        <button
          aria-label={isCollapsed ? "张小明，产品经理" : undefined}
          className={cn(
            "flex w-full items-center gap-3 rounded-xl p-2 text-left transition hover:bg-muted",
            isCollapsed && "justify-center",
          )}
          title={isCollapsed ? "张小明，产品经理" : undefined}
          type="button"
        >
          <Image
            alt=""
            className="size-10 shrink-0 rounded-full object-cover"
            height={40}
            src={UserAvatar}
            width={40}
          />
          <div className={cn("min-w-0 flex-1", isCollapsed && "sr-only")}>
            <p className="truncate font-semibold text-foreground text-sm">
              张小明
            </p>
            <p className="truncate text-muted-foreground text-xs">产品经理</p>
          </div>
          <ChevronDown
            className={cn(
              "size-4 text-muted-foreground",
              isCollapsed && "hidden",
            )}
            strokeWidth={1.8}
          />
        </button>
      </div>
    </aside>
  );
}
