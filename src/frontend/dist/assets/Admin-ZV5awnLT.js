import { c as createLucideIcon, j as jsxRuntimeExports, h as cn, x as useAuth, A as useNavigate, r as reactExports, P as Package, B as Button, l as Badge, L as Link } from "./index-CIMw5PEL.js";
import { f as formatINR } from "./PriceDisplay-KdjhdD9U.js";
import { P as PRODUCTS } from "./useProducts-Dhx4fC6c.js";
import { S as ShoppingBag } from "./shopping-bag-DaZ-l1Xe.js";
import { A as ArrowRight } from "./arrow-right-TtRqnFg7.js";
import { C as Clock } from "./clock-DuEx-UrZ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M6 3h12", key: "ggurg9" }],
  ["path", { d: "M6 8h12", key: "6g4wlu" }],
  ["path", { d: "m6 13 8.5 8", key: "u1kupk" }],
  ["path", { d: "M6 13h3", key: "wdp6ag" }],
  ["path", { d: "M9 13c6.667 0 6.667-10 0-10", key: "1nkvk2" }]
];
const IndianRupee = createLucideIcon("indian-rupee", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M16 7h6v6", key: "box55l" }],
  ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
];
const TrendingUp = createLucideIcon("trending-up", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const TriangleAlert = createLucideIcon("triangle-alert", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const Users = createLucideIcon("users", __iconNode);
function Card({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card",
      className: cn(
        "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm",
        className
      ),
      ...props
    }
  );
}
function CardHeader({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card-header",
      className: cn(
        "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6",
        className
      ),
      ...props
    }
  );
}
function CardTitle({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card-title",
      className: cn("leading-none font-semibold", className),
      ...props
    }
  );
}
function CardContent({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card-content",
      className: cn("px-6", className),
      ...props
    }
  );
}
const REVENUE_DATA = [
  { month: "May", value: 284e4 },
  { month: "Jun", value: 312e4 },
  { month: "Jul", value: 276e4 },
  { month: "Aug", value: 345e4 },
  { month: "Sep", value: 389e4 },
  { month: "Oct", value: 412e4 },
  { month: "Nov", value: 534e4 },
  { month: "Dec", value: 678e4 },
  { month: "Jan", value: 421e4 },
  { month: "Feb", value: 398e4 },
  { month: "Mar", value: 456e4 },
  { month: "Apr", value: 512e4 }
];
const ORDER_STATUS_DATA = [
  { label: "Delivered", count: 312, color: "oklch(0.52 0.16 150)" },
  { label: "Processing", count: 87, color: "oklch(0.42 0.14 265)" },
  { label: "Shipped", count: 54, color: "oklch(0.65 0.18 155)" },
  { label: "Pending", count: 43, color: "oklch(0.65 0.18 85)" },
  { label: "Cancelled", count: 28, color: "oklch(0.55 0.22 25)" }
];
const RECENT_ORDERS = [
  {
    id: "ORD-2026-0892",
    customer: "Priya Sharma",
    items: 2,
    total: 293e3,
    status: "Processing",
    date: "22 Apr 2026"
  },
  {
    id: "ORD-2026-0891",
    customer: "Rahul Mehta",
    items: 1,
    total: 145e3,
    status: "Shipped",
    date: "21 Apr 2026"
  },
  {
    id: "ORD-2026-0890",
    customer: "Anjali Patel",
    items: 3,
    total: 418e3,
    status: "Delivered",
    date: "20 Apr 2026"
  },
  {
    id: "ORD-2026-0889",
    customer: "Vikram Nair",
    items: 1,
    total: 188e3,
    status: "Confirmed",
    date: "19 Apr 2026"
  },
  {
    id: "ORD-2026-0888",
    customer: "Kavya Reddy",
    items: 2,
    total: 338e3,
    status: "Pending",
    date: "18 Apr 2026"
  }
];
const STATUS_COLORS = {
  Pending: "bg-amber-100 text-amber-800",
  Confirmed: "bg-blue-100 text-blue-800",
  Processing: "bg-purple-100 text-purple-800",
  Shipped: "bg-cyan-100 text-cyan-800",
  Delivered: "bg-green-100 text-green-800",
  Cancelled: "bg-red-100 text-red-800"
};
function PieChart({ data }) {
  const total = data.reduce((s, d) => s + d.count, 0);
  const CX = 90;
  const CY = 90;
  const R = 72;
  const IR = 44;
  let cumAngle = -Math.PI / 2;
  const slices = data.map((d) => {
    const angle = d.count / total * 2 * Math.PI;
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
      path: `M ${x1} ${y1} A ${R} ${R} 0 ${large} 1 ${x2} ${y2} L ${ix2} ${iy2} A ${IR} ${IR} 0 ${large} 0 ${ix1} ${iy1} Z`
    };
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-center gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "svg",
      {
        viewBox: "0 0 180 180",
        className: "w-40 h-40 shrink-0",
        role: "img",
        "aria-label": "Order status chart",
        children: [
          slices.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "path",
            {
              d: s.path,
              fill: s.color,
              stroke: "white",
              strokeWidth: "2"
            },
            s.label
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "text",
            {
              x: CX,
              y: CY - 7,
              textAnchor: "middle",
              fontSize: "10",
              fill: "currentColor",
              className: "fill-muted-foreground",
              fontFamily: "Figtree, sans-serif",
              children: "Total"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "text",
            {
              x: CX,
              y: CY + 9,
              textAnchor: "middle",
              fontSize: "20",
              fontWeight: "700",
              fill: "currentColor",
              className: "fill-foreground",
              fontFamily: "Space Grotesk, sans-serif",
              children: total
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1.5 w-full", children: slices.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "li",
      {
        className: "flex items-center justify-between text-xs",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "w-2.5 h-2.5 rounded-full shrink-0",
                style: { background: s.color }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: s.label })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: s.count })
        ]
      },
      s.label
    )) })
  ] });
}
function BarChart({ data }) {
  const max = Math.max(...data.map((d) => d.value));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end gap-1.5 h-32 w-full mb-2", children: data.map((d) => {
      const pct = d.value / max * 100;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center gap-0.5 flex-1 group relative",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-7 left-1/2 -translate-x-1/2 bg-foreground text-background text-[10px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10", children: formatINR(d.value) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "relative w-full flex items-end",
                style: { height: "112px" },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-full rounded-t-sm transition-all duration-300 group-hover:brightness-90 cursor-pointer bg-primary",
                    style: { height: `${pct}%` }
                  }
                )
              }
            )
          ]
        },
        d.month
      );
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1.5", children: data.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] text-muted-foreground", children: d.month }) }, d.month)) })
  ] });
}
const LOW_STOCK_ITEMS = PRODUCTS.filter((p) => p.stockCount <= 5).slice(0, 4);
function AdminPage() {
  const { isAuthenticated, isAdmin, login, isInitializing } = useAuth();
  const navigate = useNavigate();
  reactExports.useEffect(() => {
    if (!isInitializing && isAuthenticated && !isAdmin) {
      navigate({ to: "/" });
    }
  }, [isAdmin, isAuthenticated, isInitializing, navigate]);
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "min-h-[60vh] flex items-center justify-center px-4",
        "data-ocid": "admin.auth_wall",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center max-w-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-7 h-7 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl text-foreground mb-2", children: "Admin Access Required" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-muted-foreground text-sm mb-6", children: "Please sign in with your admin credentials to access the dashboard." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: login,
              disabled: isInitializing,
              "data-ocid": "admin.login_button",
              children: "Sign In with Internet Identity"
            }
          )
        ] })
      }
    );
  }
  const totalRevenue = REVENUE_DATA.reduce((s, d) => s + d.value, 0);
  const summaryCards = [
    {
      label: "Total Revenue",
      value: formatINR(totalRevenue),
      icon: IndianRupee,
      trend: "+18% vs last year",
      up: true
    },
    {
      label: "Total Orders",
      value: "524",
      icon: ShoppingBag,
      trend: "+34 this week",
      up: true
    },
    {
      label: "Products",
      value: `${PRODUCTS.length}`,
      icon: Package,
      trend: `${LOW_STOCK_ITEMS.length} low stock`,
      up: false
    },
    {
      label: "Customers",
      value: "1,248",
      icon: Users,
      trend: "+12 this week",
      up: true
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", "data-ocid": "admin.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b px-4 sm:px-6 lg:px-8 py-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto flex items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Admin Dashboard" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5 font-body", children: "Nidra Living — operations overview" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            className: "gap-1.5 hidden sm:flex",
            "data-ocid": "admin.go_orders_button",
            onClick: () => navigate({ to: "/admin/orders" }),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-3.5 h-3.5" }),
              "Orders"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            className: "gap-1.5",
            "data-ocid": "admin.go_products_button",
            onClick: () => navigate({ to: "/admin/products" }),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-3.5 h-3.5" }),
              "Products"
            ]
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-2 lg:grid-cols-4 gap-4",
          "data-ocid": "admin.summary_section",
          children: summaryCards.map((card) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Card,
            {
              className: "border-border shadow-sm hover:shadow-md transition-shadow",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-4 sm:p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body truncate", children: card.label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xl sm:text-2xl font-bold text-foreground mt-1 truncate", children: card.value }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "p",
                    {
                      className: `text-xs mt-1 flex items-center gap-1 ${card.up ? "text-green-600" : "text-amber-600"}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-3 h-3 shrink-0" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: card.trend })
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 rounded-lg bg-primary/10 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(card.icon, { className: "w-4 h-4 text-primary" }) })
              ] }) })
            },
            card.label
          ))
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "lg:col-span-2 border-border shadow-sm",
            "data-ocid": "admin.revenue_chart",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2 px-5 pt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display text-sm font-semibold text-foreground flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "w-4 h-4 text-primary" }),
                "Revenue — Last 12 Months"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "px-5 pb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BarChart, { data: REVENUE_DATA }) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "border-border shadow-sm",
            "data-ocid": "admin.orders_pie_chart",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2 px-5 pt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display text-sm font-semibold text-foreground flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-4 h-4 text-primary" }),
                "Orders by Status"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "px-5 pb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PieChart, { data: ORDER_STATUS_DATA }) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "border-border shadow-sm",
            "data-ocid": "admin.low_stock_panel",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3 px-5 pt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display text-sm font-semibold text-foreground flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-4 h-4 text-amber-500" }),
                "Low Stock Alerts"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "px-5 pb-5 space-y-0", children: [
                LOW_STOCK_ITEMS.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "All products are well-stocked." }) : LOW_STOCK_ITEMS.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-center justify-between py-2.5 border-b border-border last:border-0",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 mr-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground leading-tight truncate", children: p.name }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-mono", children: p.sku })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Badge,
                        {
                          variant: "outline",
                          className: `shrink-0 text-xs ${p.stockCount <= 2 ? "border-destructive text-destructive" : "border-amber-400 text-amber-700 bg-amber-50"}`,
                          children: [
                            p.stockCount,
                            " left"
                          ]
                        }
                      )
                    ]
                  },
                  p.id
                )),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    size: "sm",
                    className: "w-full mt-3 gap-1.5",
                    "data-ocid": "admin.manage_stock_button",
                    onClick: () => navigate({ to: "/admin/products" }),
                    children: [
                      "Manage Stock ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3.5 h-3.5" })
                    ]
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "lg:col-span-2 border-border shadow-sm",
            "data-ocid": "admin.recent_orders_panel",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3 px-5 pt-4 flex flex-row items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display text-sm font-semibold text-foreground flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-primary" }),
                  "Recent Orders"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "ghost",
                    size: "sm",
                    className: "text-xs gap-1 h-7",
                    "data-ocid": "admin.view_all_orders_link",
                    onClick: () => navigate({ to: "/admin/orders" }),
                    children: [
                      "View all ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3 h-3" })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "px-0 pb-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/30", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-2 text-xs text-muted-foreground font-medium", children: "Order" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2 text-xs text-muted-foreground font-medium hidden sm:table-cell", children: "Customer" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-2 text-xs text-muted-foreground font-medium hidden md:table-cell", children: "Total" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2 text-xs text-muted-foreground font-medium pr-5", children: "Status" })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: RECENT_ORDERS.map((order, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "tr",
                  {
                    className: "border-b border-border last:border-0 hover:bg-muted/30 transition-colors",
                    "data-ocid": `admin.recent_order.item.${idx + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-5 py-3", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-primary font-semibold", children: order.id }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: order.date })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium text-foreground hidden sm:table-cell", children: order.customer }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right font-semibold text-foreground hidden md:table-cell", children: formatINR(order.total) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 pr-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: `inline-block px-2 py-0.5 rounded-full text-xs font-medium ${STATUS_COLORS[order.status] ?? "bg-muted text-muted-foreground"}`,
                          children: order.status
                        }
                      ) })
                    ]
                  },
                  order.id
                )) })
              ] }) }) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "grid sm:grid-cols-2 gap-4 pb-4",
          "data-ocid": "admin.quick_links",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin/products", "data-ocid": "admin.products_link", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border p-5 hover:shadow-md transition-all group flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-5 h-5 text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-base text-foreground", children: "Manage Products" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-xs text-muted-foreground mt-0.5", children: "Add, edit, remove, and update stock" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin/orders", "data-ocid": "admin.orders_link", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border p-5 hover:shadow-md transition-all group flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-5 h-5 text-accent" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-base text-foreground", children: "Manage Orders" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-xs text-muted-foreground mt-0.5", children: "View, track, and update order statuses" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 text-muted-foreground group-hover:text-accent group-hover:translate-x-0.5 transition-all" })
            ] }) })
          ]
        }
      )
    ] })
  ] });
}
export {
  AdminPage as default
};
