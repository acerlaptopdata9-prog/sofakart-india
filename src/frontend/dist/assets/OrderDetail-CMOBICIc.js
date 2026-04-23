import { c as createLucideIcon, q as useParams, s as useCart, r as reactExports, j as jsxRuntimeExports, L as Link, l as Badge, p as Separator, B as Button } from "./index-CIMw5PEL.js";
import { f as formatINR } from "./PriceDisplay-KdjhdD9U.js";
import { u as ue } from "./index-CfVHATOp.js";
import { A as ArrowLeft } from "./arrow-left-CtFEplYi.js";
import { C as CircleCheck } from "./circle-check-B9d1AGet.js";
import { C as Circle } from "./circle-CysHE51H.js";
import { C as Clock } from "./clock-DuEx-UrZ.js";
import { M as MapPin } from "./map-pin-fOYxDG5_.js";
import { T as Truck } from "./truck-CAWieSzw.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
];
const CircleX = createLucideIcon("circle-x", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
];
const Copy = createLucideIcon("copy", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
];
const RefreshCw = createLucideIcon("refresh-cw", __iconNode);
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
const TIMELINE_STEPS = [
  { key: "Processing", label: "Order Placed" },
  { key: "Confirmed", label: "Confirmed" },
  { key: "Shipped", label: "Shipped" },
  { key: "Out for Delivery", label: "Out for Delivery" },
  { key: "Delivered", label: "Delivered" }
];
const STATUS_ORDER = [
  "Processing",
  "Confirmed",
  "Shipped",
  "Out for Delivery",
  "Delivered"
];
function getStepIndex(status) {
  if (status === "Cancelled" || status === "Returned") return -1;
  return STATUS_ORDER.indexOf(status);
}
function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}
function formatLongDate(iso) {
  return new Date(iso).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}
const STATUS_BADGE = {
  Pending: "bg-muted text-muted-foreground",
  Confirmed: "bg-primary/10 text-primary border border-primary/20",
  Processing: "bg-yellow-100 text-yellow-800 border border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-400",
  Shipped: "bg-blue-100 text-blue-800 border border-blue-200 dark:bg-blue-900/20 dark:text-blue-400",
  "Out for Delivery": "bg-purple-100 text-purple-800 border border-purple-200 dark:bg-purple-900/20 dark:text-purple-400",
  Delivered: "bg-green-100 text-green-800 border border-green-200 dark:bg-green-900/20 dark:text-green-400",
  Cancelled: "bg-red-100 text-red-800 border border-red-200 dark:bg-red-900/20 dark:text-red-400",
  Returned: "bg-muted text-muted-foreground border border-border"
};
function OrderDetailPage() {
  const { id } = useParams({ from: "/orders/$id" });
  const { addToCart } = useCart();
  const [cancelled, setCancelled] = reactExports.useState(false);
  const order = SAMPLE_ORDERS.find((o) => o.id === id) ?? SAMPLE_ORDERS[1];
  const currentStatus = cancelled ? "Cancelled" : order.status;
  const stepIndex = getStepIndex(currentStatus);
  const isCancelled = currentStatus === "Cancelled";
  const isDelivered = currentStatus === "Delivered";
  const canCancel = !cancelled && (order.status === "Processing" || order.status === "Confirmed");
  const subtotal = order.items.reduce((s, i) => s + i.price * i.quantity, 0);
  const shipping = subtotal >= 2e5 ? 0 : 2500;
  const gst = Math.round(subtotal * 0.12);
  const handleReorder = () => {
    for (const item of order.items) {
      addToCart(item.productId, item.quantity, item.color);
    }
    ue.success("All items added to cart");
  };
  const handleCancel = () => {
    setCancelled(true);
    ue.success(
      "Order cancelled. Refund will be processed in 5–7 business days."
    );
  };
  const handleCopyTracking = () => {
    if (order.trackingId) {
      navigator.clipboard.writeText(order.trackingId);
      ue.success("Tracking ID copied!");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "min-h-screen bg-background pb-16 lg:pb-0",
      "data-ocid": "order_detail.page",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto px-4 py-8 sm:py-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/orders",
              className: "inline-flex items-center gap-1.5 text-sm font-body text-muted-foreground hover:text-foreground transition-colors mb-4",
              "data-ocid": "order_detail.back_link",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
                "All Orders"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-body text-muted-foreground uppercase tracking-widest mb-0.5", children: "Order" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-xl sm:text-2xl text-foreground", children: [
                "#",
                order.id
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-body text-muted-foreground mt-0.5", children: [
                "Placed ",
                formatDate(order.createdAt)
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                className: `text-xs font-body px-2.5 py-1 shrink-0 ${STATUS_BADGE[currentStatus]}`,
                children: currentStatus
              }
            )
          ] })
        ] }),
        !isCancelled && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card rounded-xl border border-border p-5 mb-4",
            "data-ocid": "order_detail.timeline",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-sm text-foreground mb-5", children: "Order Progress" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-4 left-4 right-4 h-0.5 bg-border" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "absolute top-4 left-4 h-0.5 bg-primary transition-all duration-700",
                    style: {
                      width: stepIndex >= 0 ? `${stepIndex / (TIMELINE_STEPS.length - 1) * 100}%` : "0%",
                      maxWidth: "calc(100% - 2rem)"
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative flex justify-between", children: TIMELINE_STEPS.map((step, i) => {
                  const done = i <= stepIndex;
                  const active = i === stepIndex;
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex flex-col items-center gap-2",
                      "data-ocid": `order_detail.timeline.${i + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: `h-8 w-8 rounded-full flex items-center justify-center z-10 transition-smooth
                          ${done ? "bg-primary text-primary-foreground shadow-md" : "bg-card border-2 border-border text-muted-foreground"}
                          ${active ? "ring-2 ring-primary/30 ring-offset-1" : ""}`,
                            children: done ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Circle, { className: "h-3 w-3" })
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: `text-[10px] font-body text-center leading-tight max-w-[56px] ${done ? "text-primary font-semibold" : "text-muted-foreground"}`,
                            children: step.label
                          }
                        )
                      ]
                    },
                    step.key
                  );
                }) })
              ] }),
              order.estimatedDelivery && !isDelivered && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 flex items-center gap-2 text-sm font-body text-muted-foreground border-t border-border pt-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-4 w-4 text-primary shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  "Estimated delivery:",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: formatLongDate(order.estimatedDelivery) })
                ] })
              ] }),
              order.trackingId && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center justify-between gap-2 bg-muted/50 rounded-lg px-3 py-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-body text-muted-foreground uppercase tracking-wider", children: "Tracking ID" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-sm font-semibold text-foreground", children: order.trackingId })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: handleCopyTracking,
                    className: "h-8 w-8 flex items-center justify-center rounded-lg bg-card hover:bg-secondary border border-border transition-smooth",
                    "aria-label": "Copy tracking ID",
                    "data-ocid": "order_detail.copy_tracking_button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "h-3.5 w-3.5 text-muted-foreground" })
                  }
                )
              ] })
            ]
          }
        ),
        isCancelled && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 rounded-xl p-4 mb-4 flex items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-5 w-5 text-red-500 shrink-0 mt-0.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-red-800 dark:text-red-400", children: "Order Cancelled" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-body text-red-600 dark:text-red-500 mt-0.5", children: [
              "Refund of ",
              formatINR(order.totalAmount),
              " will be credited within 5–7 business days."
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card rounded-xl border border-border mb-4",
            "data-ocid": "order_detail.items",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 py-4 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-semibold text-sm text-foreground", children: [
                order.items.length,
                " ",
                order.items.length === 1 ? "Item" : "Items",
                " ",
                "Ordered"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: order.items.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex gap-4 p-5",
                  "data-ocid": `order_detail.item.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 w-16 rounded-lg bg-muted overflow-hidden border border-border shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: item.image ?? "/assets/images/placeholder.svg",
                        alt: item.productName,
                        className: "h-full w-full object-cover",
                        onError: (e) => {
                          e.currentTarget.src = "/assets/images/placeholder.svg";
                        }
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-foreground line-clamp-2 mb-0.5", children: item.productName }),
                      item.color && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-body text-muted-foreground mb-1", children: [
                        "Colour: ",
                        item.color
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-body text-muted-foreground", children: [
                        "Qty: ",
                        item.quantity
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right shrink-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-sm text-foreground", children: formatINR(item.price * item.quantity) }),
                      item.quantity > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] font-body text-muted-foreground mt-0.5", children: [
                        formatINR(item.price),
                        " each"
                      ] })
                    ] })
                  ]
                },
                `${item.productId}-${i}`
              )) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-4 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-card rounded-xl border border-border p-5",
              "data-ocid": "order_detail.address",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-4 w-4 text-muted-foreground" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-sm text-foreground", children: "Delivery Address" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-foreground font-semibold", children: order.shippingAddress.fullName }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-body text-sm text-muted-foreground leading-relaxed mt-0.5", children: [
                  order.shippingAddress.line1,
                  order.shippingAddress.line2 && `, ${order.shippingAddress.line2}`,
                  /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                  order.shippingAddress.city,
                  ", ",
                  order.shippingAddress.state,
                  /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                  order.shippingAddress.pincode
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-body text-sm text-muted-foreground mt-1.5", children: [
                  "📞 +91 ",
                  order.shippingAddress.phone
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-card rounded-xl border border-border p-5",
              "data-ocid": "order_detail.payment",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { className: "h-4 w-4 text-muted-foreground" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-sm text-foreground", children: "Payment & Delivery" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 text-sm font-body", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Method" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold text-xs", children: order.paymentMethod })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Status" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Badge,
                      {
                        className: `text-[11px] px-2 py-0 ${order.paymentStatus === "Paid" ? "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400" : "bg-red-100 text-red-800"}`,
                        children: order.paymentStatus
                      }
                    )
                  ] })
                ] })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card rounded-xl border border-border p-5 mb-6",
            "data-ocid": "order_detail.price_breakdown",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-sm text-foreground mb-4", children: "Price Breakdown" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2.5 text-sm font-body", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                    "Subtotal (",
                    order.items.length,
                    " ",
                    order.items.length === 1 ? "item" : "items",
                    ")"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: formatINR(subtotal) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Shipping" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: shipping === 0 ? "text-green-600 dark:text-green-400 font-semibold" : "text-foreground",
                      children: shipping === 0 ? "FREE" : formatINR(shipping)
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "GST (12%)" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: formatINR(gst) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-1" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-display font-bold text-base", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: "Total Paid" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: formatINR(subtotal + shipping + gst) })
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3", children: [
          isDelivered && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              className: "flex-1 gap-2",
              onClick: handleReorder,
              "data-ocid": "order_detail.reorder_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "h-4 w-4" }),
                "Reorder Items"
              ]
            }
          ),
          canCancel && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              className: "flex-1 gap-2 text-destructive border-destructive/30 hover:bg-destructive/5",
              onClick: handleCancel,
              "data-ocid": "order_detail.cancel_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-4 w-4" }),
                "Cancel Order"
              ]
            }
          )
        ] })
      ] })
    }
  );
}
export {
  OrderDetailPage as default
};
