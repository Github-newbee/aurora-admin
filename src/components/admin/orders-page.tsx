import { Download, Filter, Plus, Search } from "lucide-react";

import { AdminShell } from "@/components/admin/admin-shell";
import { orders } from "@/components/admin/data";
import { Button } from "@/components/ui/button";

const orderStats = [
  { label: "今日订单", value: "286", change: "↑ 12.4%" },
  { label: "待发货", value: "48", change: "↑ 3.1%" },
  { label: "退款申请", value: "9", change: "↓ 2.8%" },
  { label: "订单金额", value: "¥86,420", change: "↑ 8.7%" },
];

export function OrdersPage() {
  return (
    <AdminShell
      breadcrumbs={[{ label: "首页", href: "/" }, { label: "订单管理" }]}
      title="订单管理"
    >
      <div className="w-full space-y-4 p-4 md:space-y-6 md:p-6 xl:p-8">
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {orderStats.map((stat) => (
            <div
              className="rounded-2xl border border-border bg-card p-5 shadow-[0_20px_60px_rgba(15,23,42,0.045)] transition-colors dark:shadow-none"
              key={stat.label}
            >
              <p className="font-medium text-muted-foreground text-xs">
                {stat.label}
              </p>
              <p className="mt-3 font-bold text-2xl text-foreground tracking-[-0.03em]">
                {stat.value}
              </p>
              <p className="mt-2 font-semibold text-aurora-green text-xs">
                {stat.change}
              </p>
            </div>
          ))}
        </section>

        <section className="rounded-2xl border border-border bg-card p-4 shadow-[0_20px_60px_rgba(15,23,42,0.045)] transition-colors dark:shadow-none sm:p-6">
          <div className="mb-5 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <h2 className="font-bold text-foreground text-xl tracking-[-0.03em]">
                订单列表
              </h2>
              <p className="mt-1 text-muted-foreground text-sm">
                当前展示最近订单记录
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex h-10 min-w-0 items-center gap-3 rounded-xl border border-border bg-background px-3 text-muted-foreground text-sm sm:w-[280px]">
                <Search className="size-4 shrink-0" strokeWidth={1.8} />
                <span className="truncate">搜索订单号、用户、商品</span>
              </div>
              <Button
                className="h-10 gap-2 rounded-xl"
                type="button"
                variant="outline"
              >
                <Filter className="size-4" />
                筛选
              </Button>
              <Button
                className="h-10 gap-2 rounded-xl"
                type="button"
                variant="outline"
              >
                <Download className="size-4" />
                导出
              </Button>
              <Button className="h-10 gap-2 rounded-xl" type="button">
                <Plus className="size-4" />
                新建订单
              </Button>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[880px] text-left text-xs">
              <thead className="bg-muted text-muted-foreground">
                <tr>
                  <th className="px-4 py-4 font-semibold">订单号</th>
                  <th className="px-4 py-4 font-semibold">用户</th>
                  <th className="px-4 py-4 font-semibold">商品</th>
                  <th className="px-4 py-4 font-semibold">金额</th>
                  <th className="px-4 py-4 font-semibold">状态</th>
                  <th className="px-4 py-4 font-semibold">时间</th>
                  <th className="px-4 py-4 text-right font-semibold">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-muted-foreground">
                {orders.map((order) => (
                  <tr className="bg-card" key={order.id}>
                    <td className="px-4 py-4 font-medium text-foreground/80">
                      {order.id}
                    </td>
                    <td className="px-4 py-4">{order.user}</td>
                    <td className="px-4 py-4">{order.product}</td>
                    <td className="px-4 py-4 font-semibold text-foreground">
                      {order.amount}
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`rounded-md px-2.5 py-1 font-semibold text-[11px] ${order.statusClass}`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="px-4 py-4">{order.time}</td>
                    <td className="px-4 py-4 text-right">
                      <Button size="sm" type="button" variant="ghost">
                        查看详情
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </AdminShell>
  );
}
