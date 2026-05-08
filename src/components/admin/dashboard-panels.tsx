import { ChevronRight, TrendingUp } from "lucide-react";

import { BusinessLineChart } from "@/components/admin/business-line-chart";
import { alerts, metrics, orders, quickActions } from "@/components/admin/data";
import { Button } from "@/components/ui/button";

export function MetricCard({
  label,
  value,
  change,
  tone,
}: {
  label: string;
  value: string;
  change: string;
  tone: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-4 shadow-[0_10px_30px_rgba(15,23,42,0.035)] transition-colors dark:shadow-none sm:p-5">
      <p className="font-medium text-muted-foreground text-xs">{label}</p>
      <p className="mt-3 font-bold text-2xl text-foreground tracking-[-0.03em]">
        {value}
      </p>
      <p className={`mt-2 font-semibold text-xs ${tone}`}>{change}</p>
    </div>
  );
}

export function OrdersTable() {
  return (
    <section className="rounded-2xl border border-border bg-card p-4 shadow-[0_20px_60px_rgba(15,23,42,0.045)] transition-colors dark:shadow-none sm:p-6">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <h2 className="font-bold text-foreground text-xl tracking-[-0.03em]">
            数据展示
          </h2>
          <p className="mt-1 text-muted-foreground text-sm">Data Display</p>
        </div>
        <Button className="shrink-0" size="sm" type="button" variant="outline">
          查看全部
        </Button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[760px] text-left text-xs">
          <thead className="bg-muted text-muted-foreground">
            <tr>
              <th className="px-4 py-4 font-semibold">订单号</th>
              <th className="px-4 py-4 font-semibold">用户</th>
              <th className="px-4 py-4 font-semibold">商品</th>
              <th className="px-4 py-4 font-semibold">金额</th>
              <th className="px-4 py-4 font-semibold">状态</th>
              <th className="px-4 py-4 font-semibold">时间</th>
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
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function TrendChart() {
  return (
    <section className="rounded-2xl border border-border bg-card p-4 shadow-[0_20px_60px_rgba(15,23,42,0.045)] transition-colors dark:shadow-none sm:p-6">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <h2 className="font-bold text-foreground text-xl tracking-[-0.03em]">
            指标卡 & 图表
          </h2>
          <p className="mt-1 text-muted-foreground text-sm">实时业务曲线</p>
        </div>
        <TrendingUp className="size-5 shrink-0 text-primary" />
      </div>

      <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {metrics.slice(0, 3).map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </div>

      <BusinessLineChart />
    </section>
  );
}

export function FeedbackPanel() {
  return (
    <section className="rounded-2xl border border-border bg-card p-4 shadow-[0_20px_60px_rgba(15,23,42,0.045)] transition-colors dark:shadow-none sm:p-6">
      <div className="mb-5">
        <h2 className="font-bold text-foreground text-xl tracking-[-0.03em]">
          反馈
        </h2>
        <p className="mt-1 text-muted-foreground text-sm">Feedback</p>
      </div>

      <div className="space-y-4">
        {alerts.map((alert) => {
          const Icon = alert.icon;

          return (
            <div
              className={`flex gap-4 rounded-xl px-5 py-4 ${alert.className}`}
              key={alert.title}
            >
              <Icon className="mt-0.5 size-5 shrink-0" strokeWidth={2.2} />
              <div>
                <p className="font-bold text-sm">{alert.title}</p>
                <p className="mt-1 text-muted-foreground text-xs">
                  {alert.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function QuickActions() {
  return (
    <section className="rounded-2xl border border-border bg-card p-4 shadow-[0_20px_60px_rgba(15,23,42,0.045)] transition-colors dark:shadow-none sm:p-6">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <h2 className="font-bold text-foreground text-xl tracking-[-0.03em]">
            今日总收入
          </h2>
          <p className="mt-1 text-muted-foreground text-sm">
            移动端同款数据卡片
          </p>
        </div>
        <ChevronRight className="size-5 shrink-0 text-muted-foreground" />
      </div>

      <div className="rounded-xl bg-primary p-5 text-primary-foreground shadow-[0_18px_40px_rgba(37,99,235,0.25)] transition-colors dark:shadow-none">
        <p className="text-xs opacity-90">今日总收入</p>
        <p className="mt-3 font-bold text-3xl tracking-[-0.04em]">¥12,345.00</p>
        <p className="mt-2 font-medium text-xs opacity-90">较昨日 ↑ 12.5%</p>
        <svg
          aria-hidden="true"
          className="mt-3 h-12 w-full"
          viewBox="0 0 220 48"
        >
          <path
            d="M2 38 C34 32 42 8 70 18 S112 42 140 20 S180 20 218 4"
            fill="none"
            opacity="0.62"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="3"
          />
        </svg>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 text-center sm:grid-cols-4">
        {quickActions.map((action) => {
          const Icon = action.icon;

          return (
            <Button
              className="h-auto flex-col gap-2 rounded-xl py-3 text-muted-foreground hover:border-primary hover:text-primary"
              key={action.label}
              type="button"
              variant="outline"
            >
              <Icon className="size-5 text-primary" />
              {action.label}
            </Button>
          );
        })}
      </div>
    </section>
  );
}
