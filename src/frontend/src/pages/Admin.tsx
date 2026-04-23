import { formatINR } from "@/components/PriceDisplay";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";
import { PRODUCTS } from "@/hooks/useProducts";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowRight,
  Clock,
  IndianRupee,
  Package,
  ShoppingBag,
  TrendingUp,
  Users,
} from "lucide-react";
import { useEffect } from "react";

// ─── Chart data ────────────────────────────────────────────────────
const REVENUE_DATA = [
  { month: "May", value: 2840000 },
  { month: "Jun", value: 3120000 },
  { month: "Jul", value: 2760000 },
  { month: "Aug", value: 3450000 },
  { month: "Sep", value: 3890000 },
  { month: "Oct", value: 4120000 },
  { month: "Nov", value: 5340000 },
  { month: "Dec", value: 6780000 },
  { month: "Jan", value: 4210000 },
  { month: "Feb", value: 3980000 },
  { month: "Mar", value: 4560000 },
  { month: "Apr", value: 5120000 },
];

const ORDER_STATUS_DATA = [
  { label: "Delivered", count: 312, color: "oklch(0.52 0.16 150)" },
  { label: "Processing", count: 87, color: "oklch(0.42 0.14 265)" },
  { label: "Shipped", count: 54, color: "oklch(0.65 0.18 155)" },
  { label: "Pending", count: 43, color: "oklch(0.65 0.18 85)" },
  { label: "Cancelled", count: 28, color: "oklch(0.55 0.22 25)" },
];

const RECENT_ORDERS = [
  {
    id: "ORD-2026-0892",
    customer: "Priya Sharma",
    items: 2,
    total: 293000,
    status: "Processing",
    date: "22 Apr 2026",
  },
  {
    id: "ORD-2026-0891",
    customer: "Rahul Mehta",
    items: 1,
    total: 145000,
    status: "Shipped",
    date: "21 Apr 2026",
  },
  {
    id: "ORD-2026-0890",
    customer: "Anjali Patel",
    items: 3,
    total: 418000,
    status: "Delivered",
    date: "20 Apr 2026",
  },
  {
    id: "ORD-2026-0889",
    customer: "Vikram Nair",
    items: 1,
    total: 188000,
    status: "Confirmed",
    date: "19 Apr 2026",
  },
  {
    id: "ORD-2026-0888",
    customer: "Kavya Reddy",
    items: 2,
    total: 338000,
    status: "Pending",
    date: "18 Apr 2026",
  },
];

const STATUS_COLORS: Record<string, string> = {
  Pending: "bg-amber-100 text-amber-800",
  Confirmed: "bg-blue-100 text-blue-800",
  Processing: "bg-purple-100 text-purple-800",
  Shipped: "bg-cyan-100 text-cyan-800",
  Delivered: "bg-green-100 text-green-800",
  Cancelled: "bg-red-100 text-red-800",
};

// ─── Pie Chart ─────────────────────────────────────────────────────
function PieChart({ data }: { data: typeof ORDER_STATUS_DATA }) {
  const total = data.reduce((s, d) => s + d.count, 0);
  const CX = 90;
  const CY = 90;
  const R = 72;
  const IR = 44;
  let cumAngle = -Math.PI / 2;

  const slices = data.map((d) => {
    const angle = (d.count / total) * 2 * Math.PI;
    const x1 = CX + R * Math.cos(cumAngle);
    const y1 = CY + R * Math.sin(cumAngle);
    cumAngle += angle;
    const x2 = CX + R * Math.cos(cumAngle);
    const y2 = CY + R * Math.sin(cumAngle);
    const ix1 = CX + IR * Math.cos(cumAngle - angle);
    const iy1 = CY + IR * Math.sin(cumAngle - angle);
    const ix2 = CX + IR * Math.cos(cumAngle);
    const iy2 = CY + IR * Math.sin(cumAngle);
    const large = angle > Math.PI ? 1 : 0;
    return {
      ...d,
      path: `M ${x1} ${y1} A ${R} ${R} 0 ${large} 1 ${x2} ${y2} L ${ix2} ${iy2} A ${IR} ${IR} 0 ${large} 0 ${ix1} ${iy1} Z`,
    };
  });

  return (
    <div className="flex flex-col sm:flex-row items-center gap-4">
      <svg
        viewBox="0 0 180 180"
        className="w-40 h-40 shrink-0"
        role="img"
        aria-label="Order status chart"
      >
        {slices.map((s) => (
          <path
            key={s.label}
            d={s.path}
            fill={s.color}
            stroke="white"
            strokeWidth="2"
          />
        ))}
        <text
          x={CX}
          y={CY - 7}
          textAnchor="middle"
          fontSize="10"
          fill="currentColor"
          className="fill-muted-foreground"
          fontFamily="Figtree, sans-serif"
        >
          Total
        </text>
        <text
          x={CX}
          y={CY + 9}
          textAnchor="middle"
          fontSize="20"
          fontWeight="700"
          fill="currentColor"
          className="fill-foreground"
          fontFamily="Space Grotesk, sans-serif"
        >
          {total}
        </text>
      </svg>
      <ul className="space-y-1.5 w-full">
        {slices.map((s) => (
          <li
            key={s.label}
            className="flex items-center justify-between text-xs"
          >
            <span className="flex items-center gap-1.5">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ background: s.color }}
              />
              <span className="text-foreground">{s.label}</span>
            </span>
            <span className="font-semibold text-foreground">{s.count}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ─── Bar Chart ─────────────────────────────────────────────────────
function BarChart({ data }: { data: typeof REVENUE_DATA }) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <div>
      <div className="flex items-end gap-1.5 h-32 w-full mb-2">
        {data.map((d) => {
          const pct = (d.value / max) * 100;
          return (
            <div
              key={d.month}
              className="flex flex-col items-center gap-0.5 flex-1 group relative"
            >
              <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-foreground text-background text-[10px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
                {formatINR(d.value)}
              </div>
              <div
                className="relative w-full flex items-end"
                style={{ height: "112px" }}
              >
                <div
                  className="w-full rounded-t-sm transition-all duration-300 group-hover:brightness-90 cursor-pointer bg-primary"
                  style={{ height: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex gap-1.5">
        {data.map((d) => (
          <div key={d.month} className="flex-1 text-center">
            <span className="text-[9px] text-muted-foreground">{d.month}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Low Stock Products ────────────────────────────────────────────
const LOW_STOCK_ITEMS = PRODUCTS.filter((p) => p.stockCount <= 5).slice(0, 4);

// ─── Main Page ─────────────────────────────────────────────────────
export default function AdminPage() {
  const { isAuthenticated, isAdmin, login, isInitializing } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isInitializing && isAuthenticated && !isAdmin) {
      navigate({ to: "/" });
    }
  }, [isAdmin, isAuthenticated, isInitializing, navigate]);

  if (!isAuthenticated) {
    return (
      <div
        className="min-h-[60vh] flex items-center justify-center px-4"
        data-ocid="admin.auth_wall"
      >
        <div className="text-center max-w-sm">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <Package className="w-7 h-7 text-primary" />
          </div>
          <h2 className="font-display font-bold text-xl text-foreground mb-2">
            Admin Access Required
          </h2>
          <p className="font-body text-muted-foreground text-sm mb-6">
            Please sign in with your admin credentials to access the dashboard.
          </p>
          <Button
            onClick={login}
            disabled={isInitializing}
            data-ocid="admin.login_button"
          >
            Sign In with Internet Identity
          </Button>
        </div>
      </div>
    );
  }

  const totalRevenue = REVENUE_DATA.reduce((s, d) => s + d.value, 0);

  const summaryCards = [
    {
      label: "Total Revenue",
      value: formatINR(totalRevenue),
      icon: IndianRupee,
      trend: "+18% vs last year",
      up: true,
    },
    {
      label: "Total Orders",
      value: "524",
      icon: ShoppingBag,
      trend: "+34 this week",
      up: true,
    },
    {
      label: "Products",
      value: `${PRODUCTS.length}`,
      icon: Package,
      trend: `${LOW_STOCK_ITEMS.length} low stock`,
      up: false,
    },
    {
      label: "Customers",
      value: "1,248",
      icon: Users,
      trend: "+12 this week",
      up: true,
    },
  ];

  return (
    <div className="min-h-screen bg-background" data-ocid="admin.page">
      {/* Page header */}
      <div className="bg-card border-b px-4 sm:px-6 lg:px-8 py-5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">
              Admin Dashboard
            </h1>
            <p className="text-muted-foreground text-sm mt-0.5 font-body">
              Nidra Living — operations overview
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5 hidden sm:flex"
              data-ocid="admin.go_orders_button"
              onClick={() => navigate({ to: "/admin/orders" })}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Orders
            </Button>
            <Button
              size="sm"
              className="gap-1.5"
              data-ocid="admin.go_products_button"
              onClick={() => navigate({ to: "/admin/products" })}
            >
              <Package className="w-3.5 h-3.5" />
              Products
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Summary Cards */}
        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
          data-ocid="admin.summary_section"
        >
          {summaryCards.map((card) => (
            <Card
              key={card.label}
              className="border-border shadow-sm hover:shadow-md transition-shadow"
            >
              <CardContent className="p-4 sm:p-5">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground font-body truncate">
                      {card.label}
                    </p>
                    <p className="font-display text-xl sm:text-2xl font-bold text-foreground mt-1 truncate">
                      {card.value}
                    </p>
                    <p
                      className={`text-xs mt-1 flex items-center gap-1 ${card.up ? "text-green-600" : "text-amber-600"}`}
                    >
                      <TrendingUp className="w-3 h-3 shrink-0" />
                      <span className="truncate">{card.trend}</span>
                    </p>
                  </div>
                  <div className="p-2 rounded-lg bg-primary/10 shrink-0">
                    <card.icon className="w-4 h-4 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card
            className="lg:col-span-2 border-border shadow-sm"
            data-ocid="admin.revenue_chart"
          >
            <CardHeader className="pb-2 px-5 pt-4">
              <CardTitle className="font-display text-sm font-semibold text-foreground flex items-center gap-2">
                <IndianRupee className="w-4 h-4 text-primary" />
                Revenue — Last 12 Months
              </CardTitle>
            </CardHeader>
            <CardContent className="px-5 pb-5">
              <BarChart data={REVENUE_DATA} />
            </CardContent>
          </Card>

          <Card
            className="border-border shadow-sm"
            data-ocid="admin.orders_pie_chart"
          >
            <CardHeader className="pb-2 px-5 pt-4">
              <CardTitle className="font-display text-sm font-semibold text-foreground flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-primary" />
                Orders by Status
              </CardTitle>
            </CardHeader>
            <CardContent className="px-5 pb-5">
              <PieChart data={ORDER_STATUS_DATA} />
            </CardContent>
          </Card>
        </div>

        {/* Bottom row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Low stock */}
          <Card
            className="border-border shadow-sm"
            data-ocid="admin.low_stock_panel"
          >
            <CardHeader className="pb-3 px-5 pt-4">
              <CardTitle className="font-display text-sm font-semibold text-foreground flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                Low Stock Alerts
              </CardTitle>
            </CardHeader>
            <CardContent className="px-5 pb-5 space-y-0">
              {LOW_STOCK_ITEMS.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  All products are well-stocked.
                </p>
              ) : (
                LOW_STOCK_ITEMS.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between py-2.5 border-b border-border last:border-0"
                  >
                    <div className="min-w-0 mr-2">
                      <p className="text-sm font-medium text-foreground leading-tight truncate">
                        {p.name}
                      </p>
                      <p className="text-xs text-muted-foreground font-mono">
                        {p.sku}
                      </p>
                    </div>
                    <Badge
                      variant="outline"
                      className={`shrink-0 text-xs ${p.stockCount <= 2 ? "border-destructive text-destructive" : "border-amber-400 text-amber-700 bg-amber-50"}`}
                    >
                      {p.stockCount} left
                    </Badge>
                  </div>
                ))
              )}
              <Button
                variant="outline"
                size="sm"
                className="w-full mt-3 gap-1.5"
                data-ocid="admin.manage_stock_button"
                onClick={() => navigate({ to: "/admin/products" })}
              >
                Manage Stock <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </CardContent>
          </Card>

          {/* Recent orders */}
          <Card
            className="lg:col-span-2 border-border shadow-sm"
            data-ocid="admin.recent_orders_panel"
          >
            <CardHeader className="pb-3 px-5 pt-4 flex flex-row items-center justify-between">
              <CardTitle className="font-display text-sm font-semibold text-foreground flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                Recent Orders
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                className="text-xs gap-1 h-7"
                data-ocid="admin.view_all_orders_link"
                onClick={() => navigate({ to: "/admin/orders" })}
              >
                View all <ArrowRight className="w-3 h-3" />
              </Button>
            </CardHeader>
            <CardContent className="px-0 pb-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/30">
                      <th className="text-left px-5 py-2 text-xs text-muted-foreground font-medium">
                        Order
                      </th>
                      <th className="text-left px-4 py-2 text-xs text-muted-foreground font-medium hidden sm:table-cell">
                        Customer
                      </th>
                      <th className="text-right px-4 py-2 text-xs text-muted-foreground font-medium hidden md:table-cell">
                        Total
                      </th>
                      <th className="text-left px-4 py-2 text-xs text-muted-foreground font-medium pr-5">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {RECENT_ORDERS.map((order, idx) => (
                      <tr
                        key={order.id}
                        className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors"
                        data-ocid={`admin.recent_order.item.${idx + 1}`}
                      >
                        <td className="px-5 py-3">
                          <p className="font-mono text-xs text-primary font-semibold">
                            {order.id}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {order.date}
                          </p>
                        </td>
                        <td className="px-4 py-3 font-medium text-foreground hidden sm:table-cell">
                          {order.customer}
                        </td>
                        <td className="px-4 py-3 text-right font-semibold text-foreground hidden md:table-cell">
                          {formatINR(order.total)}
                        </td>
                        <td className="px-4 py-3 pr-5">
                          <span
                            className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${STATUS_COLORS[order.status] ?? "bg-muted text-muted-foreground"}`}
                          >
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick nav links */}
        <div
          className="grid sm:grid-cols-2 gap-4 pb-4"
          data-ocid="admin.quick_links"
        >
          <Link to="/admin/products" data-ocid="admin.products_link">
            <div className="bg-card rounded-xl border border-border p-5 hover:shadow-md transition-all group flex items-center justify-between">
              <div>
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                  <Package className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-display font-bold text-base text-foreground">
                  Manage Products
                </h3>
                <p className="font-body text-xs text-muted-foreground mt-0.5">
                  Add, edit, remove, and update stock
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
            </div>
          </Link>
          <Link to="/admin/orders" data-ocid="admin.orders_link">
            <div className="bg-card rounded-xl border border-border p-5 hover:shadow-md transition-all group flex items-center justify-between">
              <div>
                <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center mb-3">
                  <ShoppingBag className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-display font-bold text-base text-foreground">
                  Manage Orders
                </h3>
                <p className="font-body text-xs text-muted-foreground mt-0.5">
                  View, track, and update order statuses
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-accent group-hover:translate-x-0.5 transition-all" />
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
