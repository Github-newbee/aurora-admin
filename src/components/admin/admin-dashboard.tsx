import { AdminShell } from "@/components/admin/admin-shell";
import {
  FeedbackPanel,
  MetricCard,
  OrdersTable,
  QuickActions,
  TrendChart,
} from "@/components/admin/dashboard-panels";
import { metrics } from "@/components/admin/data";

export function AdminDashboard() {
  return (
    <AdminShell
      breadcrumbs={[{ label: "首页", href: "/" }, { label: "概览" }]}
      title="数据概览"
    >
      <div className="w-full space-y-4 p-4 md:space-y-6 md:p-6 xl:p-8">
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric) => (
            <MetricCard key={metric.label} {...metric} />
          ))}
        </section>

        <div className="grid grid-cols-1 gap-4 md:gap-6 2xl:grid-cols-[minmax(0,1.7fr)_minmax(380px,0.8fr)]">
          <div className="space-y-4 md:space-y-6">
            <OrdersTable />
            <TrendChart />
          </div>

          <div className="grid grid-cols-1 gap-4 md:gap-6 xl:grid-cols-2 2xl:grid-cols-1">
            <QuickActions />
            <FeedbackPanel />
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
