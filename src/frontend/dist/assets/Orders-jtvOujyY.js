import { x as useAuth, j as jsxRuntimeExports, B as Button, P as Package, L as Link, l as Badge } from "./index-CIMw5PEL.js";
import { E as EmptyState } from "./EmptyState-Dvf_L_Af.js";
import { f as formatINR } from "./PriceDisplay-KdjhdD9U.js";
import { S as ShoppingBag } from "./shopping-bag-DaZ-l1Xe.js";
import { C as ChevronRight } from "./chevron-right-Boc752ly.js";
const SAMPLE_ORDERS = [
  {
    id: "NL-2024-002010",
    userId: "user1",
    items: [
      {
        productId: "p5",
        productName: "SERENE Sectional",
        quantity: 1,
        price: 225e3,
        color: "Serene Indigo",
        image: "/assets/images/sofa-serene-1.jpg"
      }
    ],
    shippingAddress: {
      id: "a1",
      fullName: "Priya Sharma",
      phone: "9876543210",
      line1: "14, Greenwood Society",
      city: "Pune",
      state: "Maharashtra",
      pincode: "411045",
      isDefault: true
    },
    status: "Processing",
    totalAmount: 225e3,
    paymentMethod: "EMI (Bajaj Finserv)",
    paymentStatus: "Paid",
    createdAt: "2026-04-20T08:45:00Z",
    updatedAt: "2026-04-20T08:45:00Z",
    estimatedDelivery: "2026-04-30"
  },
  {
    id: "NL-2024-001847",
    userId: "user1",
    items: [
      {
        productId: "p1",
        productName: "The AURA Modular Sofa",
        quantity: 1,
        price: 145e3,
        color: "Midnight Indigo",
        image: "/assets/images/sofa-aura-1.jpg"
      },
      {
        productId: "p3",
        productName: "ZIRA Accent Chair",
        quantity: 2,
        price: 52e3,
        color: "Cream White",
        image: "/assets/images/chair-zira-1.jpg"
      }
    ],
    shippingAddress: {
      id: "a1",
      fullName: "Priya Sharma",
      phone: "9876543210",
      line1: "14, Greenwood Society",
      city: "Pune",
      state: "Maharashtra",
      pincode: "411045",
      isDefault: true
    },
    status: "Shipped",
    totalAmount: 249e3,
    paymentMethod: "UPI",
    paymentStatus: "Paid",
    createdAt: "2026-04-10T10:30:00Z",
    updatedAt: "2026-04-15T14:20:00Z",
    estimatedDelivery: "2026-04-22",
    trackingId: "BD123456789IN"
  },
  {
    id: "NL-2024-001623",
    userId: "user1",
    items: [
      {
        productId: "p2",
        productName: "VALOR Leather Sofa",
        quantity: 1,
        price: 188e3,
        color: "Cognac Brown",
        image: "/assets/images/sofa-valor-1.jpg"
      }
    ],
    shippingAddress: {
      id: "a1",
      fullName: "Priya Sharma",
      phone: "9876543210",
      line1: "14, Greenwood Society",
      city: "Pune",
      state: "Maharashtra",
      pincode: "411045",
      isDefault: true
    },
    status: "Delivered",
    totalAmount: 188e3,
    paymentMethod: "Credit Card",
    paymentStatus: "Paid",
    createdAt: "2026-03-20T09:15:00Z",
    updatedAt: "2026-03-29T16:00:00Z",
    estimatedDelivery: "2026-03-29"
  },
  {
    id: "NL-2024-001401",
    userId: "user1",
    items: [
      {
        productId: "p4",
        productName: "NOVA Velvet Sofa",
        quantity: 1,
        price: 169e3,
        color: "Royal Blue",
        image: "/assets/images/sofa-nova-1.jpg"
      }
    ],
    shippingAddress: {
      id: "a1",
      fullName: "Priya Sharma",
      phone: "9876543210",
      line1: "14, Greenwood Society",
      city: "Pune",
      state: "Maharashtra",
      pincode: "411045",
      isDefault: true
    },
    status: "Cancelled",
    totalAmount: 169e3,
    paymentMethod: "Net Banking",
    paymentStatus: "Refunded",
    createdAt: "2026-02-05T11:00:00Z",
    updatedAt: "2026-02-06T09:00:00Z"
  }
];
const STATUS_CONFIG = {
  Pending: { label: "Pending", className: "bg-muted text-muted-foreground" },
  Confirmed: {
    label: "Confirmed",
    className: "bg-primary/10 text-primary border border-primary/20"
  },
  Processing: {
    label: "Processing",
    className: "bg-yellow-100 text-yellow-800 border border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-400"
  },
  Shipped: {
    label: "Shipped",
    className: "bg-blue-100 text-blue-800 border border-blue-200 dark:bg-blue-900/20 dark:text-blue-400"
  },
  "Out for Delivery": {
    label: "Out for Delivery",
    className: "bg-purple-100 text-purple-800 border border-purple-200 dark:bg-purple-900/20 dark:text-purple-400"
  },
  Delivered: {
    label: "Delivered",
    className: "bg-green-100 text-green-800 border border-green-200 dark:bg-green-900/20 dark:text-green-400"
  },
  Cancelled: {
    label: "Cancelled",
    className: "bg-red-100 text-red-800 border border-red-200 dark:bg-red-900/20 dark:text-red-400"
  },
  Returned: {
    label: "Returned",
    className: "bg-muted text-muted-foreground border border-border"
  }
};
function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}
function OrderCard({ order, index }) {
  const cfg = STATUS_CONFIG[order.status];
  const thumbs = order.items.slice(0, 3);
  const extra = order.items.length - 3;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Link,
    {
      to: "/orders/$id",
      params: { id: order.id },
      className: "block bg-card rounded-xl border border-border shadow-subtle hover:shadow-card transition-smooth group",
      "data-ocid": `orders.item.${index + 1}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 sm:p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-body text-muted-foreground uppercase tracking-wider mb-0.5", children: "Order ID" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono font-semibold text-sm text-foreground truncate", children: [
              "#",
              order.id
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                className: `text-[11px] font-body px-2 py-0.5 ${cfg.className}`,
                children: cfg.label
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4 text-muted-foreground/50 group-hover:text-primary transition-colors" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
          thumbs.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-14 w-14 rounded-lg bg-muted overflow-hidden border border-border shrink-0",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: item.image ?? "/assets/images/placeholder.svg",
                  alt: item.productName,
                  className: "h-full w-full object-cover",
                  onError: (e) => {
                    e.currentTarget.src = "/assets/images/placeholder.svg";
                  }
                }
              )
            },
            `${item.productId}-${i}`
          )),
          extra > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-14 w-14 rounded-lg bg-muted border border-border flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-body text-muted-foreground font-semibold", children: [
            "+",
            extra
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto text-right min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-base text-foreground", children: formatINR(order.totalAmount) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] font-body text-muted-foreground mt-0.5", children: [
              order.items.length,
              " ",
              order.items.length === 1 ? "item" : "items"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-3 border-t border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground", children: formatDate(order.createdAt) }),
          order.estimatedDelivery && order.status !== "Delivered" && order.status !== "Cancelled" && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-body text-muted-foreground", children: [
            "Est.",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: formatDate(order.estimatedDelivery) })
          ] }),
          order.status === "Delivered" && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-body text-green-700 dark:text-green-400 font-semibold", children: [
            "Delivered ",
            formatDate(order.updatedAt)
          ] }),
          order.status === "Cancelled" && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-red-600 dark:text-red-400 font-semibold", children: "Refund initiated" })
        ] })
      ] })
    }
  );
}
function OrdersPage() {
  const { isAuthenticated, login, isInitializing } = useAuth();
  const orders = SAMPLE_ORDERS;
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "min-h-[70vh] flex flex-col items-center justify-center px-4",
        "data-ocid": "orders.page",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "h-12 w-12 text-muted-foreground/30 mb-5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl text-foreground mb-2", children: "Sign in to view your orders" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-muted-foreground mb-6 text-center max-w-xs", children: "Your complete order history and tracking information will appear here." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: login,
              disabled: isInitializing,
              "data-ocid": "orders.login_button",
              children: "Sign In with Internet Identity"
            }
          )
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "min-h-screen bg-background pb-16 lg:pb-0",
      "data-ocid": "orders.page",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto px-4 py-8 sm:py-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-body text-muted-foreground uppercase tracking-widest mb-1", children: "Account" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-2xl sm:text-3xl text-foreground flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-6 w-6 text-primary" }),
            "My Orders"
          ] }),
          orders.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-body text-muted-foreground mt-1", children: [
            orders.length,
            " orders placed"
          ] })
        ] }),
        orders.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "orders.empty_state", children: /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, { variant: "orders" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3", "data-ocid": "orders.list", children: orders.map((order, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(OrderCard, { order, index: i }, order.id)) })
      ] })
    }
  );
}
export {
  OrdersPage as default
};
