import { formatINR } from "@/components/PriceDisplay";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/hooks/useCart";
import type { Order, OrderStatus } from "@/types";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Clock,
  Copy,
  MapPin,
  Package,
  RefreshCw,
  Truck,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const SAMPLE_ORDERS: Order[] = [
  {
    id: "NL-2024-002010",
    userId: "user1",
    items: [
      {
        productId: "p5",
        productName: "SERENE Sectional",
        quantity: 1,
        price: 225000,
        color: "Serene Indigo",
        image: "/assets/images/sofa-serene-1.jpg",
      },
    ],
    shippingAddress: {
      id: "a1",
      fullName: "Priya Sharma",
      phone: "9876543210",
      line1: "14, Greenwood Society",
      city: "Pune",
      state: "Maharashtra",
      pincode: "411045",
      isDefault: true,
    },
    status: "Processing",
    totalAmount: 225000,
    paymentMethod: "EMI (Bajaj Finserv)",
    paymentStatus: "Paid",
    createdAt: "2026-04-20T08:45:00Z",
    updatedAt: "2026-04-20T08:45:00Z",
    estimatedDelivery: "2026-04-30",
  },
  {
    id: "NL-2024-001847",
    userId: "user1",
    items: [
      {
        productId: "p1",
        productName: "The AURA Modular Sofa",
        quantity: 1,
        price: 145000,
        color: "Midnight Indigo",
        image: "/assets/images/sofa-aura-1.jpg",
      },
      {
        productId: "p3",
        productName: "ZIRA Accent Chair",
        quantity: 2,
        price: 52000,
        color: "Cream White",
        image: "/assets/images/chair-zira-1.jpg",
      },
    ],
    shippingAddress: {
      id: "a1",
      fullName: "Priya Sharma",
      phone: "9876543210",
      line1: "14, Greenwood Society",
      city: "Pune",
      state: "Maharashtra",
      pincode: "411045",
      isDefault: true,
    },
    status: "Shipped",
    totalAmount: 249000,
    paymentMethod: "UPI",
    paymentStatus: "Paid",
    createdAt: "2026-04-10T10:30:00Z",
    updatedAt: "2026-04-15T14:20:00Z",
    estimatedDelivery: "2026-04-22",
    trackingId: "BD123456789IN",
  },
  {
    id: "NL-2024-001623",
    userId: "user1",
    items: [
      {
        productId: "p2",
        productName: "VALOR Leather Sofa",
        quantity: 1,
        price: 188000,
        color: "Cognac Brown",
        image: "/assets/images/sofa-valor-1.jpg",
      },
    ],
    shippingAddress: {
      id: "a1",
      fullName: "Priya Sharma",
      phone: "9876543210",
      line1: "14, Greenwood Society",
      city: "Pune",
      state: "Maharashtra",
      pincode: "411045",
      isDefault: true,
    },
    status: "Delivered",
    totalAmount: 188000,
    paymentMethod: "Credit Card",
    paymentStatus: "Paid",
    createdAt: "2026-03-20T09:15:00Z",
    updatedAt: "2026-03-29T16:00:00Z",
    estimatedDelivery: "2026-03-29",
  },
  {
    id: "NL-2024-001401",
    userId: "user1",
    items: [
      {
        productId: "p4",
        productName: "NOVA Velvet Sofa",
        quantity: 1,
        price: 169000,
        color: "Royal Blue",
        image: "/assets/images/sofa-nova-1.jpg",
      },
    ],
    shippingAddress: {
      id: "a1",
      fullName: "Priya Sharma",
      phone: "9876543210",
      line1: "14, Greenwood Society",
      city: "Pune",
      state: "Maharashtra",
      pincode: "411045",
      isDefault: true,
    },
    status: "Cancelled",
    totalAmount: 169000,
    paymentMethod: "Net Banking",
    paymentStatus: "Refunded",
    createdAt: "2026-02-05T11:00:00Z",
    updatedAt: "2026-02-06T09:00:00Z",
  },
];

type TimelineStep = { key: OrderStatus; label: string };

const TIMELINE_STEPS: TimelineStep[] = [
  { key: "Processing", label: "Order Placed" },
  { key: "Confirmed", label: "Confirmed" },
  { key: "Shipped", label: "Shipped" },
  { key: "Out for Delivery", label: "Out for Delivery" },
  { key: "Delivered", label: "Delivered" },
];

const STATUS_ORDER: OrderStatus[] = [
  "Processing",
  "Confirmed",
  "Shipped",
  "Out for Delivery",
  "Delivered",
];

function getStepIndex(status: OrderStatus): number {
  if (status === "Cancelled" || status === "Returned") return -1;
  return STATUS_ORDER.indexOf(status);
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatLongDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

const STATUS_BADGE: Record<OrderStatus, string> = {
  Pending: "bg-muted text-muted-foreground",
  Confirmed: "bg-primary/10 text-primary border border-primary/20",
  Processing:
    "bg-yellow-100 text-yellow-800 border border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-400",
  Shipped:
    "bg-blue-100 text-blue-800 border border-blue-200 dark:bg-blue-900/20 dark:text-blue-400",
  "Out for Delivery":
    "bg-purple-100 text-purple-800 border border-purple-200 dark:bg-purple-900/20 dark:text-purple-400",
  Delivered:
    "bg-green-100 text-green-800 border border-green-200 dark:bg-green-900/20 dark:text-green-400",
  Cancelled:
    "bg-red-100 text-red-800 border border-red-200 dark:bg-red-900/20 dark:text-red-400",
  Returned: "bg-muted text-muted-foreground border border-border",
};

export default function OrderDetailPage() {
  const { id } = useParams({ from: "/orders/$id" });
  const { addToCart } = useCart();
  const [cancelled, setCancelled] = useState(false);

  const order = SAMPLE_ORDERS.find((o) => o.id === id) ?? SAMPLE_ORDERS[1];
  const currentStatus: OrderStatus = cancelled ? "Cancelled" : order.status;
  const stepIndex = getStepIndex(currentStatus);
  const isCancelled = currentStatus === "Cancelled";
  const isDelivered = currentStatus === "Delivered";
  const canCancel =
    !cancelled &&
    (order.status === "Processing" || order.status === "Confirmed");

  const subtotal = order.items.reduce((s, i) => s + i.price * i.quantity, 0);
  const shipping = subtotal >= 200000 ? 0 : 2500;
  const gst = Math.round(subtotal * 0.12);

  const handleReorder = () => {
    for (const item of order.items) {
      addToCart(item.productId, item.quantity, item.color);
    }
    toast.success("All items added to cart");
  };

  const handleCancel = () => {
    setCancelled(true);
    toast.success(
      "Order cancelled. Refund will be processed in 5–7 business days.",
    );
  };

  const handleCopyTracking = () => {
    if (order.trackingId) {
      navigator.clipboard.writeText(order.trackingId);
      toast.success("Tracking ID copied!");
    }
  };

  return (
    <div
      className="min-h-screen bg-background pb-16 lg:pb-0"
      data-ocid="order_detail.page"
    >
      <div className="max-w-2xl mx-auto px-4 py-8 sm:py-12">
        {/* Back + header */}
        <div className="mb-6">
          <Link
            to="/orders"
            className="inline-flex items-center gap-1.5 text-sm font-body text-muted-foreground hover:text-foreground transition-colors mb-4"
            data-ocid="order_detail.back_link"
          >
            <ArrowLeft className="h-4 w-4" />
            All Orders
          </Link>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-body text-muted-foreground uppercase tracking-widest mb-0.5">
                Order
              </p>
              <h1 className="font-display font-bold text-xl sm:text-2xl text-foreground">
                #{order.id}
              </h1>
              <p className="text-sm font-body text-muted-foreground mt-0.5">
                Placed {formatDate(order.createdAt)}
              </p>
            </div>
            <Badge
              className={`text-xs font-body px-2.5 py-1 shrink-0 ${STATUS_BADGE[currentStatus]}`}
            >
              {currentStatus}
            </Badge>
          </div>
        </div>

        {/* Status timeline */}
        {!isCancelled && (
          <div
            className="bg-card rounded-xl border border-border p-5 mb-4"
            data-ocid="order_detail.timeline"
          >
            <h2 className="font-display font-semibold text-sm text-foreground mb-5">
              Order Progress
            </h2>
            <div className="relative">
              {/* Background rail */}
              <div className="absolute top-4 left-4 right-4 h-0.5 bg-border" />
              {/* Progress fill */}
              <div
                className="absolute top-4 left-4 h-0.5 bg-primary transition-all duration-700"
                style={{
                  width:
                    stepIndex >= 0
                      ? `${(stepIndex / (TIMELINE_STEPS.length - 1)) * 100}%`
                      : "0%",
                  maxWidth: "calc(100% - 2rem)",
                }}
              />
              {/* Steps */}
              <div className="relative flex justify-between">
                {TIMELINE_STEPS.map((step, i) => {
                  const done = i <= stepIndex;
                  const active = i === stepIndex;
                  return (
                    <div
                      key={step.key}
                      className="flex flex-col items-center gap-2"
                      data-ocid={`order_detail.timeline.${i + 1}`}
                    >
                      <div
                        className={`h-8 w-8 rounded-full flex items-center justify-center z-10 transition-smooth
                          ${done ? "bg-primary text-primary-foreground shadow-md" : "bg-card border-2 border-border text-muted-foreground"}
                          ${active ? "ring-2 ring-primary/30 ring-offset-1" : ""}`}
                      >
                        {done ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : (
                          <Circle className="h-3 w-3" />
                        )}
                      </div>
                      <span
                        className={`text-[10px] font-body text-center leading-tight max-w-[56px] ${done ? "text-primary font-semibold" : "text-muted-foreground"}`}
                      >
                        {step.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Estimated delivery */}
            {order.estimatedDelivery && !isDelivered && (
              <div className="mt-5 flex items-center gap-2 text-sm font-body text-muted-foreground border-t border-border pt-4">
                <Clock className="h-4 w-4 text-primary shrink-0" />
                <span>
                  Estimated delivery:{" "}
                  <strong className="text-foreground">
                    {formatLongDate(order.estimatedDelivery)}
                  </strong>
                </span>
              </div>
            )}

            {/* Tracking ID */}
            {order.trackingId && (
              <div className="mt-3 flex items-center justify-between gap-2 bg-muted/50 rounded-lg px-3 py-2">
                <div>
                  <p className="text-[11px] font-body text-muted-foreground uppercase tracking-wider">
                    Tracking ID
                  </p>
                  <p className="font-mono text-sm font-semibold text-foreground">
                    {order.trackingId}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyTracking}
                  className="h-8 w-8 flex items-center justify-center rounded-lg bg-card hover:bg-secondary border border-border transition-smooth"
                  aria-label="Copy tracking ID"
                  data-ocid="order_detail.copy_tracking_button"
                >
                  <Copy className="h-3.5 w-3.5 text-muted-foreground" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Cancelled notice */}
        {isCancelled && (
          <div className="bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 rounded-xl p-4 mb-4 flex items-start gap-3">
            <XCircle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
            <div>
              <p className="font-display font-semibold text-sm text-red-800 dark:text-red-400">
                Order Cancelled
              </p>
              <p className="text-xs font-body text-red-600 dark:text-red-500 mt-0.5">
                Refund of {formatINR(order.totalAmount)} will be credited within
                5–7 business days.
              </p>
            </div>
          </div>
        )}

        {/* Order items */}
        <div
          className="bg-card rounded-xl border border-border mb-4"
          data-ocid="order_detail.items"
        >
          <div className="px-5 py-4 border-b border-border">
            <h2 className="font-display font-semibold text-sm text-foreground">
              {order.items.length} {order.items.length === 1 ? "Item" : "Items"}{" "}
              Ordered
            </h2>
          </div>
          <div className="divide-y divide-border">
            {order.items.map((item, i) => (
              <div
                key={`${item.productId}-${i}`}
                className="flex gap-4 p-5"
                data-ocid={`order_detail.item.${i + 1}`}
              >
                <div className="h-16 w-16 rounded-lg bg-muted overflow-hidden border border-border shrink-0">
                  <img
                    src={item.image ?? "/assets/images/placeholder.svg"}
                    alt={item.productName}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src =
                        "/assets/images/placeholder.svg";
                    }}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-display font-semibold text-sm text-foreground line-clamp-2 mb-0.5">
                    {item.productName}
                  </p>
                  {item.color && (
                    <p className="text-xs font-body text-muted-foreground mb-1">
                      Colour: {item.color}
                    </p>
                  )}
                  <p className="text-xs font-body text-muted-foreground">
                    Qty: {item.quantity}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-display font-bold text-sm text-foreground">
                    {formatINR(item.price * item.quantity)}
                  </p>
                  {item.quantity > 1 && (
                    <p className="text-[11px] font-body text-muted-foreground mt-0.5">
                      {formatINR(item.price)} each
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Two-col layout: address + payment */}
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          {/* Delivery address */}
          <div
            className="bg-card rounded-xl border border-border p-5"
            data-ocid="order_detail.address"
          >
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <h2 className="font-display font-semibold text-sm text-foreground">
                Delivery Address
              </h2>
            </div>
            <p className="font-body text-sm text-foreground font-semibold">
              {order.shippingAddress.fullName}
            </p>
            <p className="font-body text-sm text-muted-foreground leading-relaxed mt-0.5">
              {order.shippingAddress.line1}
              {order.shippingAddress.line2 &&
                `, ${order.shippingAddress.line2}`}
              <br />
              {order.shippingAddress.city}, {order.shippingAddress.state}
              <br />
              {order.shippingAddress.pincode}
            </p>
            <p className="font-body text-sm text-muted-foreground mt-1.5">
              📞 +91 {order.shippingAddress.phone}
            </p>
          </div>

          {/* Payment info */}
          <div
            className="bg-card rounded-xl border border-border p-5"
            data-ocid="order_detail.payment"
          >
            <div className="flex items-center gap-2 mb-3">
              <Truck className="h-4 w-4 text-muted-foreground" />
              <h2 className="font-display font-semibold text-sm text-foreground">
                Payment & Delivery
              </h2>
            </div>
            <div className="space-y-2 text-sm font-body">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Method</span>
                <span className="text-foreground font-semibold text-xs">
                  {order.paymentMethod}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Status</span>
                <Badge
                  className={`text-[11px] px-2 py-0 ${order.paymentStatus === "Paid" ? "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400" : "bg-red-100 text-red-800"}`}
                >
                  {order.paymentStatus}
                </Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Price breakdown */}
        <div
          className="bg-card rounded-xl border border-border p-5 mb-6"
          data-ocid="order_detail.price_breakdown"
        >
          <h2 className="font-display font-semibold text-sm text-foreground mb-4">
            Price Breakdown
          </h2>
          <div className="space-y-2.5 text-sm font-body">
            <div className="flex justify-between">
              <span className="text-muted-foreground">
                Subtotal ({order.items.length}{" "}
                {order.items.length === 1 ? "item" : "items"})
              </span>
              <span className="text-foreground">{formatINR(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Shipping</span>
              <span
                className={
                  shipping === 0
                    ? "text-green-600 dark:text-green-400 font-semibold"
                    : "text-foreground"
                }
              >
                {shipping === 0 ? "FREE" : formatINR(shipping)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">GST (12%)</span>
              <span className="text-foreground">{formatINR(gst)}</span>
            </div>
            <Separator className="my-1" />
            <div className="flex justify-between font-display font-bold text-base">
              <span className="text-foreground">Total Paid</span>
              <span className="text-foreground">
                {formatINR(subtotal + shipping + gst)}
              </span>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          {isDelivered && (
            <Button
              className="flex-1 gap-2"
              onClick={handleReorder}
              data-ocid="order_detail.reorder_button"
            >
              <RefreshCw className="h-4 w-4" />
              Reorder Items
            </Button>
          )}
          {canCancel && (
            <Button
              variant="outline"
              className="flex-1 gap-2 text-destructive border-destructive/30 hover:bg-destructive/5"
              onClick={handleCancel}
              data-ocid="order_detail.cancel_button"
            >
              <XCircle className="h-4 w-4" />
              Cancel Order
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
