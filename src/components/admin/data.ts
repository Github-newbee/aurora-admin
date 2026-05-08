import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  Calendar,
  CircleCheck,
  CircleHelp,
  Info,
  LayoutDashboard,
  MessageSquare,
  Package,
  Settings,
  ShoppingBag,
  TriangleAlert,
  UserRound,
  Users,
  XCircle,
} from "lucide-react";

export type NavigationItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  active?: boolean;
  badge?: string;
};

export const navigation: NavigationItem[] = [
  { label: "概览", href: "/", icon: LayoutDashboard, active: true },
  { label: "数据分析", href: "/analytics", icon: BarChart3 },
  { label: "订单管理", href: "/orders", icon: Calendar },
  { label: "用户管理", href: "/users", icon: UserRound },
  { label: "消息中心", href: "/messages", icon: MessageSquare, badge: "12" },
  { label: "设置", href: "/settings", icon: Settings },
  { label: "帮助中心", href: "/help", icon: CircleHelp },
];

export const metrics = [
  {
    label: "访问量",
    value: "12,345",
    change: "↑ 12.5%",
    tone: "text-primary",
  },
  {
    label: "订单量",
    value: "1,234",
    change: "↑ 8.3%",
    tone: "text-aurora-green",
  },
  {
    label: "转化率",
    value: "8.23%",
    change: "↓ 1.2%",
    tone: "text-destructive",
  },
  {
    label: "客单价",
    value: "¥ 689",
    change: "↑ 4.6%",
    tone: "text-aurora-purple",
  },
];

export const orders = [
  {
    id: "ORD20240520001",
    user: "张小明",
    product: "无线耳机",
    amount: "¥299.00",
    status: "已支付",
    statusClass:
      "bg-[#DCFCE7] text-aurora-green dark:bg-emerald-500/15 dark:text-emerald-300",
    time: "2024-05-20 14:30",
  },
  {
    id: "ORD20240520002",
    user: "李小红",
    product: "智能手表",
    amount: "¥899.00",
    status: "待发货",
    statusClass:
      "bg-[#FEF3C7] text-aurora-orange dark:bg-amber-500/15 dark:text-amber-300",
    time: "2024-05-20 13:20",
  },
  {
    id: "ORD20240520003",
    user: "王大力",
    product: "机械键盘",
    amount: "¥499.00",
    status: "已完成",
    statusClass:
      "bg-[#DCFCE7] text-aurora-green dark:bg-emerald-500/15 dark:text-emerald-300",
    time: "2024-05-20 11:10",
  },
  {
    id: "ORD20240520004",
    user: "赵小美",
    product: "显示器",
    amount: "¥1299.00",
    status: "已取消",
    statusClass:
      "bg-[#FEE2E2] text-destructive dark:bg-red-500/15 dark:text-red-300",
    time: "2024-05-20 09:15",
  },
];

export const alerts = [
  {
    title: "操作成功",
    description: "您的操作已成功完成。",
    icon: CircleCheck,
    className:
      "bg-[#EAF8EF] text-aurora-green dark:bg-emerald-500/15 dark:text-emerald-300",
  },
  {
    title: "提示信息",
    description: "请检查您的输入信息是否正确。",
    icon: TriangleAlert,
    className:
      "bg-[#FFF7E6] text-aurora-orange dark:bg-amber-500/15 dark:text-amber-300",
  },
  {
    title: "错误信息",
    description: "系统遇到了一些问题，请稍后重试。",
    icon: XCircle,
    className:
      "bg-[#FDECEC] text-destructive dark:bg-red-500/15 dark:text-red-300",
  },
  {
    title: "普通消息",
    description: "这是一条普通的消息提醒。",
    icon: Info,
    className: "bg-secondary text-primary",
  },
];

export const quickActions = [
  { label: "订单", icon: ShoppingBag },
  { label: "用户", icon: Users },
  { label: "商品", icon: Package },
  { label: "数据", icon: BarChart3 },
];
