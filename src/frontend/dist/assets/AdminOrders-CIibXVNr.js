import { c as createLucideIcon, x as useAuth, A as useNavigate, r as reactExports, j as jsxRuntimeExports, L as Link, B as Button, P as Package, l as Badge } from "./index-CIMw5PEL.js";
import { f as formatINR } from "./PriceDisplay-KdjhdD9U.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, D as Dialog, g as DialogTrigger, d as DialogContent, e as DialogHeader, f as DialogTitle } from "./tabs-DPr-IbB2.js";
import { I as Input } from "./input-RG8-X8Gn.js";
import { L as Label } from "./index-4ZIdFjv3.js";
import { S as Select, b as SelectTrigger, d as SelectValue, e as SelectContent, f as SelectItem } from "./index-CVGoeDXr.js";
import { T as Textarea } from "./textarea-Dj_DULGK.js";
import { A as ArrowLeft } from "./arrow-left-CtFEplYi.js";
import { M as MapPin } from "./map-pin-fOYxDG5_.js";
import "./check-Ij9chX_0.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M12 15V3", key: "m9g1x1" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
];
const Download = createLucideIcon("download", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
];
const Eye = createLucideIcon("eye", __iconNode);
const SAMPLE_ORDERS = [
  {
    id: "ORD-2026-0892",
    userId: "u1",
    items: [
      {
        productId: "p1",
        productName: "The AURA Modular Sofa",
        quantity: 1,
        price: 145e3,
        image: "/assets/images/sofa-aura-1.jpg"
      },
      {
        productId: "p4",
        productName: "NOVA Velvet Sofa",
        quantity: 1,
        price: 148e3
      }
    ],
    shippingAddress: {
      id: "a1",
      fullName: "Priya Sharma",
      phone: "9876543210",
      line1: "42, Koramangala 5th Block",
      city: "Bengaluru",
      state: "Karnataka",
      pincode: "560095",
      isDefault: true
    },
    status: "Processing",
    totalAmount: 293e3,
    paymentMethod: "UPI",
    paymentStatus: "Paid",
    createdAt: "2026-04-22T08:32:00Z",
    updatedAt: "2026-04-22T10:00:00Z"
  },
  {
    id: "ORD-2026-0891",
    userId: "u2",
    items: [
      {
        productId: "p2",
        productName: "VALOR Leather Sofa",
        quantity: 1,
        price: 145e3
      }
    ],
    shippingAddress: {
      id: "a2",
      fullName: "Rahul Mehta",
      phone: "9988776655",
      line1: "78, Bandra West",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400050",
      isDefault: true
    },
    status: "Shipped",
    totalAmount: 145e3,
    paymentMethod: "Credit Card",
    paymentStatus: "Paid",
    createdAt: "2026-04-21T14:10:00Z",
    updatedAt: "2026-04-22T09:00:00Z",
    trackingId: "DHLIND8823991",
    estimatedDelivery: "2026-04-26"
  },
  {
    id: "ORD-2026-0890",
    userId: "u3",
    items: [
      {
        productId: "p3",
        productName: "ZIRA Accent Chair",
        quantity: 2,
        price: 52e3
      },
      {
        productId: "p5",
        productName: "HAVEN Ottoman",
        quantity: 1,
        price: 38e3
      }
    ],
    shippingAddress: {
      id: "a3",
      fullName: "Anjali Patel",
      phone: "9765432100",
      line1: "12, Navrangpura",
      city: "Ahmedabad",
      state: "Gujarat",
      pincode: "380009",
      isDefault: true
    },
    status: "Delivered",
    totalAmount: 142e3,
    paymentMethod: "Net Banking",
    paymentStatus: "Paid",
    createdAt: "2026-04-20T11:00:00Z",
    updatedAt: "2026-04-23T17:30:00Z"
  },
  {
    id: "ORD-2026-0889",
    userId: "u4",
    items: [
      {
        productId: "p2",
        productName: "VALOR Leather Sofa",
        quantity: 1,
        price: 188e3
      }
    ],
    shippingAddress: {
      id: "a4",
      fullName: "Vikram Nair",
      phone: "9845671230",
      line1: "55, T Nagar",
      city: "Chennai",
      state: "Tamil Nadu",
      pincode: "600017",
      isDefault: true
    },
    status: "Confirmed",
    totalAmount: 188e3,
    paymentMethod: "EMI",
    paymentStatus: "Paid",
    createdAt: "2026-04-19T16:45:00Z",
    updatedAt: "2026-04-20T09:00:00Z"
  },
  {
    id: "ORD-2026-0888",
    userId: "u5",
    items: [
      {
        productId: "p1",
        productName: "The AURA Modular Sofa",
        quantity: 1,
        price: 145e3
      },
      {
        productId: "p6",
        productName: "SERENE Sofa Bed",
        quantity: 1,
        price: 193e3
      }
    ],
    shippingAddress: {
      id: "a5",
      fullName: "Kavya Reddy",
      phone: "9123456780",
      line1: "Plot 9, Jubilee Hills",
      city: "Hyderabad",
      state: "Telangana",
      pincode: "500033",
      isDefault: true
    },
    status: "Pending",
    totalAmount: 338e3,
    paymentMethod: "Debit Card",
    paymentStatus: "Paid",
    createdAt: "2026-04-18T09:20:00Z",
    updatedAt: "2026-04-18T09:20:00Z"
  },
  {
    id: "ORD-2026-0887",
    userId: "u6",
    items: [
      {
        productId: "p7",
        productName: "LOFT Recliner",
        quantity: 1,
        price: 76e3
      }
    ],
    shippingAddress: {
      id: "a6",
      fullName: "Arnav Singh",
      phone: "9911223344",
      line1: "Sector 18, Noida",
      city: "Noida",
      state: "Uttar Pradesh",
      pincode: "201301",
      isDefault: true
    },
    status: "Cancelled",
    totalAmount: 76e3,
    paymentMethod: "UPI",
    paymentStatus: "Refunded",
    createdAt: "2026-04-15T13:00:00Z",
    updatedAt: "2026-04-17T11:00:00Z"
  }
];
const ALL_STATUSES = [
  "Pending",
  "Confirmed",
  "Processing",
  "Shipped",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
  "Returned"
];
const STATUS_STYLES = {
  Pending: "bg-amber-100 text-amber-800 border-amber-200",
  Confirmed: "bg-blue-100 text-blue-800 border-blue-200",
  Processing: "bg-purple-100 text-purple-800 border-purple-200",
  Shipped: "bg-cyan-100 text-cyan-800 border-cyan-200",
  "Out for Delivery": "bg-orange-100 text-orange-800 border-orange-200",
  Delivered: "bg-green-100 text-green-800 border-green-200",
  Cancelled: "bg-red-100 text-red-800 border-red-200",
  Returned: "bg-violet-100 text-violet-800 border-violet-200"
};
const FILTER_TABS = [
  { value: "all", label: "All Orders" },
  { value: "Pending", label: "Pending" },
  { value: "Processing", label: "Processing" },
  { value: "Shipped", label: "Shipped" },
  { value: "Delivered", label: "Delivered" },
  { value: "Cancelled", label: "Cancelled" }
];
function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}
function OrderDetailsDialog({ order }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Dialog, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        type: "button",
        variant: "ghost",
        size: "icon",
        className: "h-8 w-8",
        "aria-label": "View order details",
        "data-ocid": "admin_orders.view_details_button",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "h-3.5 w-3.5" })
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      DialogContent,
      {
        className: "max-w-md",
        "data-ocid": "admin_orders.details_dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display text-base", children: [
            "Order ",
            order.id
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "outline",
                  className: `${STATUS_STYLES[order.status]} text-xs`,
                  children: order.status
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "outline",
                  className: `text-xs ${order.paymentStatus === "Paid" ? "border-green-300 bg-green-50 text-green-700" : "border-amber-300 bg-amber-50 text-amber-700"}`,
                  children: order.paymentStatus
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: order.paymentMethod })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2", children: "Items" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: order.items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex justify-between items-center",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 mr-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground truncate", children: item.productName }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                        "Qty: ",
                        item.quantity
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground shrink-0", children: formatINR(item.price * item.quantity) })
                  ]
                },
                item.productId
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between pt-2 mt-2 border-t border-border font-bold text-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatINR(order.totalAmount) })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2 flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3 h-3" }),
                " Delivery Address"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-lg p-3 text-xs text-foreground space-y-0.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold", children: order.shippingAddress.fullName }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: order.shippingAddress.line1 }),
                order.shippingAddress.line2 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: order.shippingAddress.line2 }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                  order.shippingAddress.city,
                  ", ",
                  order.shippingAddress.state,
                  " —",
                  " ",
                  order.shippingAddress.pincode
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground", children: [
                  "📞 ",
                  order.shippingAddress.phone
                ] })
              ] })
            ] }),
            order.trackingId && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Tracking ID" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-sm text-primary mt-0.5", children: order.trackingId })
            ] }),
            order.estimatedDelivery && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Estimated Delivery" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground mt-0.5", children: formatDate(order.estimatedDelivery) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-6 text-xs text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: "Placed" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: formatDate(order.createdAt) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: "Updated" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: formatDate(order.updatedAt) })
              ] })
            ] })
          ] })
        ]
      }
    )
  ] });
}
function StatusUpdateCell({
  order,
  idx,
  onUpdate
}) {
  const [open, setOpen] = reactExports.useState(false);
  const [selectedStatus, setSelectedStatus] = reactExports.useState(
    order.status
  );
  const [note, setNote] = reactExports.useState("");
  const handleApply = () => {
    onUpdate(order.id, selectedStatus, note);
    setNote("");
    setOpen(false);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Dialog, { open, onOpenChange: setOpen, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        type: "button",
        variant: "outline",
        size: "sm",
        className: "text-xs h-7 gap-1",
        "data-ocid": `admin_orders.update_status_button.${idx + 1}`,
        children: "Update"
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      DialogContent,
      {
        className: "max-w-sm",
        "data-ocid": "admin_orders.update_status_dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-base", children: "Update Order Status" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-mono", children: order.id }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "New Status" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: selectedStatus,
                  onValueChange: (v) => setSelectedStatus(v),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "admin_orders.status_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: ALL_STATUSES.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: s, children: s }, s)) })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Internal Note (optional)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Textarea,
                {
                  placeholder: "e.g. Dispatched from Delhi warehouse",
                  value: note,
                  onChange: (e) => setNote(e.target.value),
                  className: "resize-none h-16 text-xs",
                  "data-ocid": "admin_orders.status_note_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  className: "flex-1",
                  onClick: () => setOpen(false),
                  "data-ocid": "admin_orders.status_cancel_button",
                  children: "Cancel"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  className: "flex-1",
                  onClick: handleApply,
                  "data-ocid": "admin_orders.status_confirm_button",
                  children: "Apply"
                }
              )
            ] })
          ] })
        ]
      }
    )
  ] });
}
function exportCSV(orders) {
  const headers = [
    "Order ID",
    "Customer",
    "City",
    "Items",
    "Total (₹)",
    "Payment",
    "Status",
    "Date"
  ];
  const rows = orders.map((o) => [
    o.id,
    o.shippingAddress.fullName,
    o.shippingAddress.city,
    o.items.map((i) => `${i.productName} x${i.quantity}`).join(" | "),
    o.totalAmount,
    o.paymentMethod,
    o.status,
    formatDate(o.createdAt)
  ]);
  const csv = [headers, ...rows].map(
    (r) => r.map(String).map((v) => `"${v}"`).join(",")
  ).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "nidra-orders.csv";
  a.click();
  URL.revokeObjectURL(url);
}
function AdminOrdersPage() {
  const { isAuthenticated, isAdmin, isInitializing } = useAuth();
  const navigate = useNavigate();
  reactExports.useEffect(() => {
    if (!isInitializing && isAuthenticated && !isAdmin) {
      navigate({ to: "/" });
    }
  }, [isAdmin, isAuthenticated, isInitializing, navigate]);
  const [orders, setOrders] = reactExports.useState(SAMPLE_ORDERS);
  const [activeTab, setActiveTab] = reactExports.useState("all");
  const [searchId, setSearchId] = reactExports.useState("");
  const updateStatus = (orderId, status, _note) => {
    setOrders(
      (prev) => prev.map(
        (o) => o.id === orderId ? { ...o, status, updatedAt: (/* @__PURE__ */ new Date()).toISOString() } : o
      )
    );
  };
  const filtered = orders.filter((o) => {
    const matchTab = activeTab === "all" || o.status === activeTab;
    const matchSearch = !searchId || o.id.toLowerCase().includes(searchId.toLowerCase()) || o.shippingAddress.fullName.toLowerCase().includes(searchId.toLowerCase());
    return matchTab && matchSearch;
  });
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "min-h-[60vh] flex items-center justify-center",
        "data-ocid": "admin_orders.auth_wall",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body", children: "Please sign in to access order management." })
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", "data-ocid": "admin_orders.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b px-4 sm:px-6 lg:px-8 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/admin",
          className: "inline-flex items-center gap-1 text-xs font-body text-muted-foreground hover:text-foreground mb-2 transition-colors",
          "data-ocid": "admin_orders.back_link",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-3 w-3" }),
            " Dashboard"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl sm:text-2xl font-bold text-foreground", children: "Order Management" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-xs font-body mt-0.5", children: [
            filtered.length,
            " of ",
            orders.length,
            " orders"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            className: "gap-1.5 shrink-0",
            onClick: () => exportCSV(filtered),
            "data-ocid": "admin_orders.export_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Export CSV" })
            ]
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col sm:flex-row gap-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          placeholder: "Search by order ID or customer name…",
          value: searchId,
          onChange: (e) => setSearchId(e.target.value),
          className: "pl-3",
          "data-ocid": "admin_orders.search_input"
        }
      ) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Tabs, { value: activeTab, onValueChange: setActiveTab, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        TabsList,
        {
          className: "w-max min-w-full sm:w-auto",
          "data-ocid": "admin_orders.filter_tabs",
          children: FILTER_TABS.map((tab) => {
            const count = tab.value === "all" ? orders.length : orders.filter((o) => o.status === tab.value).length;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: tab.value,
                "data-ocid": `admin_orders.filter_${tab.value.toLowerCase().replace(/\s/g, "_")}_tab`,
                className: "gap-1.5 text-xs",
                children: [
                  tab.label,
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] bg-muted rounded-full px-1.5 py-0 font-medium", children: count })
                ]
              },
              tab.value
            );
          })
        }
      ) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card rounded-xl border border-border shadow-sm overflow-hidden", children: filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center justify-center py-16 text-center",
          "data-ocid": "admin_orders.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-10 h-10 text-muted-foreground mb-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: "No orders found" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Try adjusting the filters or search query." })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/30", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs font-medium text-muted-foreground", children: "Order" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs font-medium text-muted-foreground hidden sm:table-cell", children: "Customer" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs font-medium text-muted-foreground hidden md:table-cell", children: "Items" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 text-xs font-medium text-muted-foreground", children: "Total" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs font-medium text-muted-foreground", children: "Status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 text-xs font-medium text-muted-foreground pr-5", children: "Actions" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: filtered.map((order, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: "border-b border-border last:border-0 hover:bg-muted/20 transition-colors",
            "data-ocid": `admin_orders.row.${idx + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs font-semibold text-primary", children: order.id }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: formatDate(order.createdAt) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 hidden sm:table-cell", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground text-sm", children: order.shippingAddress.fullName }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  order.shippingAddress.city,
                  ",",
                  " ",
                  order.shippingAddress.state
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 hidden md:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-2 max-w-xs", children: order.items.map((i) => `${i.productName} ×${i.quantity}`).join(", ") }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-right", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground", children: formatINR(order.totalAmount) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: `text-[10px] font-medium ${order.paymentStatus === "Paid" ? "text-green-600" : order.paymentStatus === "Refunded" ? "text-violet-600" : "text-amber-600"}`,
                    children: order.paymentStatus
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "outline",
                  className: `text-xs ${STATUS_STYLES[order.status] ?? "border-border text-muted-foreground"}`,
                  children: order.status
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 pr-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 justify-end", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(OrderDetailsDialog, { order }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  StatusUpdateCell,
                  {
                    order,
                    idx,
                    onUpdate: updateStatus
                  }
                )
              ] }) })
            ]
          },
          order.id
        )) })
      ] }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-4 text-xs text-muted-foreground pb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          "Total Revenue:",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: formatINR(filtered.reduce((s, o) => s + o.totalAmount, 0)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          "Paid:",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-green-600", children: filtered.filter((o) => o.paymentStatus === "Paid").length })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          "Refunded:",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-violet-600", children: filtered.filter((o) => o.paymentStatus === "Refunded").length })
        ] })
      ] })
    ] })
  ] });
}
export {
  AdminOrdersPage as default
};
