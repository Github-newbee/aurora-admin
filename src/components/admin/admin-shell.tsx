"use client";

import type { ReactNode } from "react";
import { useState } from "react";

import {
  AdminHeader,
  type HeaderBreadcrumb,
} from "@/components/admin/admin-header";
import { AppSidebar } from "@/components/admin/sidebar";

type AdminShellProps = {
  title: string;
  breadcrumbs?: HeaderBreadcrumb[];
  children: ReactNode;
};

export function AdminShell({
  title,
  breadcrumbs = [],
  children,
}: AdminShellProps) {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  return (
    <main className="flex h-svh w-full overflow-hidden bg-background text-foreground">
      <AppSidebar className="hidden lg:flex" collapsed={isSidebarCollapsed} />

      <section className="flex min-w-0 flex-1 flex-col">
        <AdminHeader
          breadcrumbs={breadcrumbs}
          isSidebarCollapsed={isSidebarCollapsed}
          mobileNavigation={<AppSidebar inSheet />}
          title={title}
          onSidebarToggle={() =>
            setIsSidebarCollapsed((currentValue) => !currentValue)
          }
        />

        <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
      </section>
    </main>
  );
}
