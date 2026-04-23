import { formatINR } from "@/components/PriceDisplay";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/useAuth";
import type { Order, OrderStatus } from "@/types";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Download, Eye, MapPin, Package } from "lucide-react";
import { useEffect, useState } from "react";

// ─── Sample data ────────────────────────────────────────────────────
const SAMPLE_ORDERS: Order[] = [
  {
    id: "ORD-2026-0892",
    userId: "u1",
    items: [
      {
        productId: "p1",
        productName: "The AURA Modular Sofa",
        quantity: 1,
        price: 145000,
        image: "/assets/images/sofa-aura-1.jpg",
      },
      {
        productId: "p4",
        productName: "NOVA Velvet Sofa",
        quantity: 1,
        price: 148000,
      },
    ],
    shippingAddress: {
      id: "a1",
      fullName: "Priya Sharma",
      phone: "9876543210",
      line1: "42, Koramangala 5th Block",
      city: "Bengaluru",
      state: "Karnataka",
      pincode: "560095",
      isDefault: true,
    },
    status: "Processing",
    totalAmount: 293000,
    paymentMethod: "UPI",
    paymentStatus: "Paid",
    createdAt: "2026-04-22T08:32:00Z",
    updatedAt: "2026-04-22T10:00:00Z",
  },
  {
    id: "ORD-2026-0891",
    userId: "u2",
    items: [
      {
        productId: "p2",
        productName: "VALOR Leather Sofa",
        quantity: 1,
        price: 145000,
      },
    ],
    shippingAddress: {
      id: "a2",
      fullName: "Rahul Mehta",
      phone: "9988776655",
      line1: "78, Bandra West",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400050",
      isDefault: true,
    },
    status: "Shipped",
    totalAmount: 145000,
    paymentMethod: "Credit Card",
    paymentStatus: "Paid",
    createdAt: "2026-04-21T14:10:00Z",
    updatedAt: "2026-04-22T09:00:00Z",
    trackingId: "DHLIND8823991",
    estimatedDelivery: "2026-04-26",
  },
  {
    id: "ORD-2026-0890",
    userId: "u3",
    items: [
      {
        productId: "p3",
        productName: "ZIRA Accent Chair",
        quantity: 2,
        price: 52000,
      },
      {
        productId: "p5",
        productName: "HAVEN Ottoman",
        quantity: 1,
        price: 38000,
      },
    ],
    shippingAddress: {
      id: "a3",
      fullName: "Anjali Patel",
      phone: "9765432100",
      line1: "12, Navrangpura",
      city: "Ahmedabad",
      state: "Gujarat",
      pincode: "380009",
      isDefault: true,
    },
    status: "Delivered",
    totalAmount: 142000,
    paymentMethod: "Net Banking",
    paymentStatus: "Paid",
    createdAt: "2026-04-20T11:00:00Z",
    updatedAt: "2026-04-23T17:30:00Z",
  },
  {
    id: "ORD-2026-0889",
    userId: "u4",
    items: [
      {
        productId: "p2",
        productName: "VALOR Leather Sofa",
        quantity: 1,
        price: 188000,
      },
    ],
    shippingAddress: {
      id: "a4",
      fullName: "Vikram Nair",
      phone: "9845671230",
      line1: "55, T Nagar",
      city: "Chennai",
      state: "Tamil Nadu",
      pincode: "600017",
      isDefault: true,
    },
    status: "Confirmed",
    totalAmount: 188000,
    paymentMethod: "EMI",
    paymentStatus: "Paid",
    createdAt: "2026-04-19T16:45:00Z",
    updatedAt: "2026-04-20T09:00:00Z",
  },
  {
    id: "ORD-2026-0888",
    userId: "u5",
    items: [
      {
        productId: "p1",
        productName: "The AURA Modular Sofa",
        quantity: 1,
        price: 145000,
      },
      {
        productId: "p6",
        productName: "SERENE Sofa Bed",
        quantity: 1,
        price: 193000,
      },
    ],
    shippingAddress: {
      id: "a5",
      fullName: "Kavya Reddy",
      phone: "9123456780",
      line1: "Plot 9, Jubilee Hills",
      city: "Hyderabad",
      state: "Telangana",
      pincode: "500033",
      isDefault: true,
    },
    status: "Pending",
    totalAmount: 338000,
    paymentMethod: "Debit Card",
    paymentStatus: "Paid",
    createdAt: "2026-04-18T09:20:00Z",
    updatedAt: "2026-04-18T09:20:00Z",
  },
  {
    id: "ORD-2026-0887",
    userId: "u6",
    items: [
      {
        productId: "p7",
        productName: "LOFT Recliner",
        quantity: 1,
        price: 76000,
      },
    ],
    shippingAddress: {
      id: "a6",
      fullName: "Arnav Singh",
      phone: "9911223344",
      line1: "Sector 18, Noida",
      city: "Noida",
      state: "Uttar Pradesh",
      pincode: "201301",
      isDefault: true,
    },
    status: "Cancelled",
    totalAmount: 76000,
    paymentMethod: "UPI",
    paymentStatus: "Refunded",
    createdAt: "2026-04-15T13:00:00Z",
    updatedAt: "2026-04-17T11:00:00Z",
  },
];

const ALL_STATUSES: OrderStatus[] = [
  "Pending",
  "Confirmed",
  "Processing",
  "Shipped",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
  "Returned",
];

const STATUS_STYLES: Record<string, string> = {
  Pending: "bg-amber-100 text-amber-800 border-amber-200",
  Confirmed: "bg-blue-100 text-blue-800 border-blue-200",
  Processing: "bg-purple-100 text-purple-800 border-purple-200",
  Shipped: "bg-cyan-100 text-cyan-800 border-cyan-200",
  "Out for Delivery": "bg-orange-100 text-orange-800 border-orange-200",
  Delivered: "bg-green-100 text-green-800 border-green-200",
  Cancelled: "bg-red-100 text-red-800 border-red-200",
  Returned: "bg-violet-100 text-violet-800 border-violet-200",
};

const FILTER_TABS: { value: string; label: string }[] = [
  { value: "all", label: "All Orders" },
  { value: "Pending", label: "Pending" },
  { value: "Processing", label: "Processing" },
  { value: "Shipped", label: "Shipped" },
  { value: "Delivered", label: "Delivered" },
  { value: "Cancelled", label: "Cancelled" },
];

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

// ─── Order Details Dialog ──────────────────────────────────────────
function OrderDetailsDialog({ order }: { order: Order }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          aria-label="View order details"
          data-ocid="admin_orders.view_details_button"
        >
          <Eye className="h-3.5 w-3.5" />
        </Button>
      </DialogTrigger>
      <DialogContent
        className="max-w-md"
        data-ocid="admin_orders.details_dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-base">
            Order {order.id}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 text-sm">
          {/* Status & payment */}
          <div className="flex gap-3 flex-wrap">
            <Badge
              variant="outline"
              className={`${STATUS_STYLES[order.status]} text-xs`}
            >
              {order.status}
            </Badge>
            <Badge
              variant="outline"
              className={`text-xs ${order.paymentStatus === "Paid" ? "border-green-300 bg-green-50 text-green-700" : "border-amber-300 bg-amber-50 text-amber-700"}`}
            >
              {order.paymentStatus}
            </Badge>
            <span className="text-xs text-muted-foreground">
              {order.paymentMethod}
            </span>
          </div>

          {/* Items */}
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
              Items
            </p>
            <div className="space-y-2">
              {order.items.map((item) => (
                <div
                  key={item.productId}
                  className="flex justify-between items-center"
                >
                  <div className="min-w-0 mr-2">
                    <p className="font-medium text-foreground truncate">
                      {item.productName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Qty: {item.quantity}
                    </p>
                  </div>
                  <p className="font-semibold text-foreground shrink-0">
                    {formatINR(item.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>
            <div className="flex justify-between pt-2 mt-2 border-t border-border font-bold text-foreground">
              <span>Total</span>
              <span>{formatINR(order.totalAmount)}</span>
            </div>
          </div>

          {/* Address */}
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2 flex items-center gap-1">
              <MapPin className="w-3 h-3" /> Delivery Address
            </p>
            <div className="bg-muted/40 rounded-lg p-3 text-xs text-foreground space-y-0.5">
              <p className="font-semibold">{order.shippingAddress.fullName}</p>
              <p>{order.shippingAddress.line1}</p>
              {order.shippingAddress.line2 && (
                <p>{order.shippingAddress.line2}</p>
              )}
              <p>
                {order.shippingAddress.city}, {order.shippingAddress.state} —{" "}
                {order.shippingAddress.pincode}
              </p>
              <p className="text-muted-foreground">
                📞 {order.shippingAddress.phone}
              </p>
            </div>
          </div>

          {/* Tracking */}
          {order.trackingId && (
            <div>
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Tracking ID
              </Label>
              <p className="font-mono text-sm text-primary mt-0.5">
                {order.trackingId}
              </p>
            </div>
          )}
          {order.estimatedDelivery && (
            <div>
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Estimated Delivery
              </Label>
              <p className="text-sm text-foreground mt-0.5">
                {formatDate(order.estimatedDelivery)}
              </p>
            </div>
          )}

          {/* Dates */}
          <div className="flex gap-6 text-xs text-muted-foreground">
            <div>
              <p className="font-medium">Placed</p>
              <p>{formatDate(order.createdAt)}</p>
            </div>
            <div>
              <p className="font-medium">Updated</p>
              <p>{formatDate(order.updatedAt)}</p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ─── Status Update Cell ────────────────────────────────────────────
function StatusUpdateCell({
  order,
  idx,
  onUpdate,
}: {
  order: Order;
  idx: number;
  onUpdate: (id: string, status: OrderStatus, note: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<OrderStatus>(
    order.status,
  );
  const [note, setNote] = useState("");

  const handleApply = () => {
    onUpdate(order.id, selectedStatus, note);
    setNote("");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="text-xs h-7 gap-1"
          data-ocid={`admin_orders.update_status_button.${idx + 1}`}
        >
          Update
        </Button>
      </DialogTrigger>
      <DialogContent
        className="max-w-sm"
        data-ocid="admin_orders.update_status_dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-base">
            Update Order Status
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-3 pt-1">
          <p className="text-xs text-muted-foreground font-mono">{order.id}</p>
          <div className="space-y-1">
            <Label className="text-xs">New Status</Label>
            <Select
              value={selectedStatus}
              onValueChange={(v) => setSelectedStatus(v as OrderStatus)}
            >
              <SelectTrigger data-ocid="admin_orders.status_select">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {ALL_STATUSES.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Internal Note (optional)</Label>
            <Textarea
              placeholder="e.g. Dispatched from Delhi warehouse"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="resize-none h-16 text-xs"
              data-ocid="admin_orders.status_note_input"
            />
          </div>
          <div className="flex gap-2 pt-1">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => setOpen(false)}
              data-ocid="admin_orders.status_cancel_button"
            >
              Cancel
            </Button>
            <Button
              className="flex-1"
              onClick={handleApply}
              data-ocid="admin_orders.status_confirm_button"
            >
              Apply
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ─── Export helper ─────────────────────────────────────────────────
function exportCSV(orders: Order[]) {
  const headers = [
    "Order ID",
    "Customer",
    "City",
    "Items",
    "Total (₹)",
    "Payment",
    "Status",
    "Date",
  ];
  const rows = orders.map((o) => [
    o.id,
    o.shippingAddress.fullName,
    o.shippingAddress.city,
    o.items.map((i) => `${i.productName} x${i.quantity}`).join(" | "),
    o.totalAmount,
    o.paymentMethod,
    o.status,
    formatDate(o.createdAt),
  ]);
  const csv = [headers, ...rows]
    .map((r) =>
      r
        .map(String)
        .map((v) => `"${v}"`)
        .join(","),
    )
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "nidra-orders.csv";
  a.click();
  URL.revokeObjectURL(url);
}

// ─── Main Page ─────────────────────────────────────────────────────
export default function AdminOrdersPage() {
  const { isAuthenticated, isAdmin, isInitializing } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isInitializing && isAuthenticated && !isAdmin) {
      navigate({ to: "/" });
    }
  }, [isAdmin, isAuthenticated, isInitializing, navigate]);

  const [orders, setOrders] = useState<Order[]>(SAMPLE_ORDERS);
  const [activeTab, setActiveTab] = useState("all");
  const [searchId, setSearchId] = useState("");

  const updateStatus = (
    orderId: string,
    status: OrderStatus,
    _note: string,
  ) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? { ...o, status, updatedAt: new Date().toISOString() }
          : o,
      ),
    );
  };

  const filtered = orders.filter((o) => {
    const matchTab = activeTab === "all" || o.status === activeTab;
    const matchSearch =
      !searchId ||
      o.id.toLowerCase().includes(searchId.toLowerCase()) ||
      o.shippingAddress.fullName.toLowerCase().includes(searchId.toLowerCase());
    return matchTab && matchSearch;
  });

  if (!isAuthenticated) {
    return (
      <div
        className="min-h-[60vh] flex items-center justify-center"
        data-ocid="admin_orders.auth_wall"
      >
        <p className="text-muted-foreground font-body">
          Please sign in to access order management.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background" data-ocid="admin_orders.page">
      {/* Header */}
      <div className="bg-card border-b px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto">
          <Link
            to="/admin"
            className="inline-flex items-center gap-1 text-xs font-body text-muted-foreground hover:text-foreground mb-2 transition-colors"
            data-ocid="admin_orders.back_link"
          >
            <ArrowLeft className="h-3 w-3" /> Dashboard
          </Link>
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-xl sm:text-2xl font-bold text-foreground">
                Order Management
              </h1>
              <p className="text-muted-foreground text-xs font-body mt-0.5">
                {filtered.length} of {orders.length} orders
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5 shrink-0"
              onClick={() => exportCSV(filtered)}
              data-ocid="admin_orders.export_button"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Export CSV</span>
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-5">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Input
              placeholder="Search by order ID or customer name…"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              className="pl-3"
              data-ocid="admin_orders.search_input"
            />
          </div>
        </div>

        {/* Status tabs */}
        <div className="overflow-x-auto">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList
              className="w-max min-w-full sm:w-auto"
              data-ocid="admin_orders.filter_tabs"
            >
              {FILTER_TABS.map((tab) => {
                const count =
                  tab.value === "all"
                    ? orders.length
                    : orders.filter((o) => o.status === tab.value).length;
                return (
                  <TabsTrigger
                    key={tab.value}
                    value={tab.value}
                    data-ocid={`admin_orders.filter_${tab.value.toLowerCase().replace(/\s/g, "_")}_tab`}
                    className="gap-1.5 text-xs"
                  >
                    {tab.label}
                    <span className="text-[10px] bg-muted rounded-full px-1.5 py-0 font-medium">
                      {count}
                    </span>
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </Tabs>
        </div>

        {/* Orders table */}
        <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
          {filtered.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-16 text-center"
              data-ocid="admin_orders.empty_state"
            >
              <Package className="w-10 h-10 text-muted-foreground mb-3" />
              <p className="font-display font-semibold text-foreground">
                No orders found
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Try adjusting the filters or search query.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">
                      Order
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground hidden sm:table-cell">
                      Customer
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground hidden md:table-cell">
                      Items
                    </th>
                    <th className="text-right px-4 py-3 text-xs font-medium text-muted-foreground">
                      Total
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">
                      Status
                    </th>
                    <th className="text-right px-4 py-3 text-xs font-medium text-muted-foreground pr-5">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((order, idx) => (
                    <tr
                      key={order.id}
                      className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors"
                      data-ocid={`admin_orders.row.${idx + 1}`}
                    >
                      <td className="px-4 py-3">
                        <p className="font-mono text-xs font-semibold text-primary">
                          {order.id}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {formatDate(order.createdAt)}
                        </p>
                      </td>
                      <td className="px-4 py-3 hidden sm:table-cell">
                        <p className="font-medium text-foreground text-sm">
                          {order.shippingAddress.fullName}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {order.shippingAddress.city},{" "}
                          {order.shippingAddress.state}
                        </p>
                      </td>
                      <td className="px-4 py-3 hidden md:table-cell">
                        <p className="text-xs text-muted-foreground line-clamp-2 max-w-xs">
                          {order.items
                            .map((i) => `${i.productName} ×${i.quantity}`)
                            .join(", ")}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <p className="font-bold text-foreground">
                          {formatINR(order.totalAmount)}
                        </p>
                        <p
                          className={`text-[10px] font-medium ${order.paymentStatus === "Paid" ? "text-green-600" : order.paymentStatus === "Refunded" ? "text-violet-600" : "text-amber-600"}`}
                        >
                          {order.paymentStatus}
                        </p>
                      </td>
                      <td className="px-4 py-3">
                        <Badge
                          variant="outline"
                          className={`text-xs ${STATUS_STYLES[order.status] ?? "border-border text-muted-foreground"}`}
                        >
                          {order.status}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 pr-5">
                        <div className="flex items-center gap-1 justify-end">
                          <OrderDetailsDialog order={order} />
                          <StatusUpdateCell
                            order={order}
                            idx={idx}
                            onUpdate={updateStatus}
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Summary footer */}
        <div className="flex flex-wrap gap-4 text-xs text-muted-foreground pb-4">
          <span>
            Total Revenue:{" "}
            <strong className="text-foreground">
              {formatINR(filtered.reduce((s, o) => s + o.totalAmount, 0))}
            </strong>
          </span>
          <span>
            Paid:{" "}
            <strong className="text-green-600">
              {filtered.filter((o) => o.paymentStatus === "Paid").length}
            </strong>
          </span>
          <span>
            Refunded:{" "}
            <strong className="text-violet-600">
              {filtered.filter((o) => o.paymentStatus === "Refunded").length}
            </strong>
          </span>
        </div>
      </div>
    </div>
  );
}
