import { j as jsxRuntimeExports, B as Button, L as Link, P as Package, S as Search, H as Heart } from "./index-CIMw5PEL.js";
import { S as ShoppingBag } from "./shopping-bag-DaZ-l1Xe.js";
const DEFAULTS = {
  cart: {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "h-12 w-12 text-muted-foreground/40" }),
    title: "Your cart is empty",
    description: "Add some beautiful pieces to your cart and they will appear here.",
    actionLabel: "Browse Collections",
    actionHref: "/products"
  },
  orders: {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-12 w-12 text-muted-foreground/40" }),
    title: "No orders yet",
    description: "Your order history will appear here once you make your first purchase.",
    actionLabel: "Start Shopping",
    actionHref: "/products"
  },
  wishlist: {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "h-12 w-12 text-muted-foreground/40" }),
    title: "Your wishlist is empty",
    description: "Save pieces you love and find them here whenever you are ready.",
    actionLabel: "Explore Sofas",
    actionHref: "/products"
  },
  products: {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "h-12 w-12 text-muted-foreground/40" }),
    title: "No products found",
    description: "We could not find any products matching your criteria. Try adjusting your filters.",
    actionLabel: "Clear Filters",
    actionHref: "/products"
  },
  search: {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "h-12 w-12 text-muted-foreground/40" }),
    title: "No results found",
    description: "We could not find anything matching your search. Try different keywords.",
    actionLabel: "Browse All",
    actionHref: "/products"
  },
  generic: {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-12 w-12 text-muted-foreground/40" }),
    title: "Nothing here yet",
    description: "This section is empty. Check back later.",
    actionLabel: "Go Home",
    actionHref: "/"
  }
};
function EmptyState({
  variant = "generic",
  title,
  description,
  actionLabel,
  actionHref,
  onAction,
  className = ""
}) {
  const defaults = DEFAULTS[variant];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `flex flex-col items-center justify-center py-20 px-6 text-center ${className}`,
      "data-ocid": "empty_state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-5 opacity-60", children: defaults.icon }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-xl text-foreground mb-2", children: title ?? defaults.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body text-muted-foreground max-w-xs leading-relaxed mb-6", children: description ?? defaults.description }),
        onAction ? /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: onAction, "data-ocid": "empty_state.primary_button", children: actionLabel ?? defaults.actionLabel }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: actionHref ?? defaults.actionHref, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { "data-ocid": "empty_state.primary_button", children: actionLabel ?? defaults.actionLabel }) })
      ]
    }
  );
}
export {
  EmptyState as E
};
