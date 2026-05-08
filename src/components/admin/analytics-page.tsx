import { Activity, ArrowUpRight, MousePointerClick, Users } from "lucide-react";

import { AdminShell } from "@/components/admin/admin-shell";
import { BusinessLineChart } from "@/components/admin/business-line-chart";

const channelData = [
  {
    name: "自然搜索",
    value: "42.8%",
    visitors: "5,284",
    color: "bg-primary",
  },
  {
    name: "广告投放",
    value: "28.4%",
    visitors: "3,506",
    color: "bg-aurora-green",
  },
  {
    name: "社交媒体",
    value: "18.6%",
    visitors: "2,296",
    color: "bg-aurora-purple",
  },
  {
    name: "直接访问",
    value: "10.2%",
    visitors: "1,259",
    color: "bg-aurora-orange",
  },
];

const realtimeItems = [
  { label: "在线访客", value: "1,248", icon: Users },
  { label: "点击次数", value: "8,392", icon: MousePointerClick },
  { label: "活跃会话", value: "642", icon: Activity },
];

export function AnalyticsPage() {
  return (
    <AdminShell
      breadcrumbs={[{ label: "首页", href: "/" }, { label: "数据分析" }]}
      title="数据分析"
    >
      <div className="w-full space-y-4 p-4 md:space-y-6 md:p-6 xl:p-8">
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {realtimeItems.map((item) => {
            const Icon = item.icon;

            return (
              <div
                className="rounded-2xl border border-border bg-card p-5 shadow-[0_20px_60px_rgba(15,23,42,0.045)] transition-colors dark:shadow-none"
                key={item.label}
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-medium text-muted-foreground text-xs">
                      {item.label}
                    </p>
                    <p className="mt-3 font-bold text-2xl text-foreground tracking-[-0.03em]">
                      {item.value}
                    </p>
                  </div>
                  <span className="flex size-11 items-center justify-center rounded-xl bg-secondary text-primary">
                    <Icon className="size-5" strokeWidth={1.9} />
                  </span>
                </div>
                <p className="mt-4 flex items-center gap-1 font-semibold text-aurora-green text-xs">
                  <ArrowUpRight className="size-3.5" />
                  较上一小时增长 6.8%
                </p>
              </div>
            );
          })}
        </section>

        <section className="grid grid-cols-1 gap-4 md:gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(320px,0.85fr)]">
          <div className="rounded-2xl border border-border bg-card p-4 shadow-[0_20px_60px_rgba(15,23,42,0.045)] transition-colors dark:shadow-none sm:p-6">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <h2 className="font-bold text-foreground text-xl tracking-[-0.03em]">
                  访问趋势
                </h2>
                <p className="mt-1 text-muted-foreground text-sm">
                  最近 7 天流量变化
                </p>
              </div>
            </div>
            <BusinessLineChart />
          </div>

          <div className="rounded-2xl border border-border bg-card p-4 shadow-[0_20px_60px_rgba(15,23,42,0.045)] transition-colors dark:shadow-none sm:p-6">
            <div className="mb-5">
              <h2 className="font-bold text-foreground text-xl tracking-[-0.03em]">
                渠道占比
              </h2>
              <p className="mt-1 text-muted-foreground text-sm">访客来源分布</p>
            </div>

            <div className="space-y-4">
              {channelData.map((channel) => (
                <div key={channel.name}>
                  <div className="mb-2 flex items-center justify-between gap-3 text-sm">
                    <span className="font-medium text-foreground">
                      {channel.name}
                    </span>
                    <span className="font-semibold text-muted-foreground">
                      {channel.visitors}
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className={`h-full rounded-full ${channel.color}`}
                      style={{ width: channel.value }}
                    />
                  </div>
                  <p className="mt-1 text-muted-foreground text-xs">
                    占比 {channel.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </AdminShell>
  );
}
