import { r as reactExports, s as useCart, j as jsxRuntimeExports, H as Heart, B as Button, t as ShoppingCart } from "./index-CIMw5PEL.js";
import { E as EmptyState } from "./EmptyState-Dvf_L_Af.js";
import { P as ProductCard } from "./ProductCard-DcX5Peiw.js";
import { P as PRODUCTS } from "./useProducts-Dhx4fC6c.js";
import { u as ue } from "./index-CfVHATOp.js";
import { S as Share2 } from "./share-2-BhUI2tMi.js";
import "./shopping-bag-DaZ-l1Xe.js";
import "./star-CQl647UW.js";
const WISHLIST_KEY = "nidra_wishlist";
function loadWishlist() {
  try {
    const raw = localStorage.getItem(WISHLIST_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}
function saveWishlist(ids) {
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(ids));
}
const DEFAULT_IDS = ["p2", "p5", "p4"];
function WishlistPage() {
  const [wishlist, setWishlist] = reactExports.useState(() => {
    const stored = loadWishlist();
    if (stored.length === 0) {
      saveWishlist(DEFAULT_IDS);
      return DEFAULT_IDS;
    }
    return stored;
  });
  const { addToCart } = useCart();
  const wishlistedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));
  const handleToggle = (id) => {
    const updated = wishlist.includes(id) ? wishlist.filter((x) => x !== id) : [...wishlist, id];
    setWishlist(updated);
    saveWishlist(updated);
    if (wishlist.includes(id)) {
      ue.success("Removed from wishlist");
    }
  };
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "My Nidra Living Wishlist",
        text: "Check out my curated sofa collection!",
        url: window.location.href
      }).catch(() => null);
    } else {
      navigator.clipboard.writeText(window.location.href);
      ue.success("Wishlist link copied!");
    }
  };
  const handleAddAll = () => {
    const inStock = wishlistedProducts.filter((p) => p.inStock);
    for (const p of inStock) {
      addToCart(p.id, 1);
    }
    ue.success(`${inStock.length} items added to cart`);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "min-h-screen bg-background pb-16 lg:pb-0",
      "data-ocid": "wishlist.page",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 py-8 sm:py-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4 mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-body text-muted-foreground uppercase tracking-widest mb-1", children: "My Account" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-2xl sm:text-3xl text-foreground flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "h-6 w-6 text-accent fill-accent/20" }),
              "Wishlist"
            ] }),
            wishlistedProducts.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-body text-muted-foreground mt-1", children: [
              wishlistedProducts.length,
              " ",
              wishlistedProducts.length === 1 ? "piece" : "pieces",
              " saved"
            ] })
          ] }),
          wishlistedProducts.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              className: "gap-2 shrink-0",
              onClick: handleShare,
              "data-ocid": "wishlist.share_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "h-4 w-4" }),
                "Share"
              ]
            }
          )
        ] }),
        wishlistedProducts.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "wishlist.empty_state", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          EmptyState,
          {
            variant: "wishlist",
            title: "Your wishlist is empty",
            description: "Save pieces you love by tapping the heart icon on any product.",
            actionLabel: "Explore Collection",
            actionHref: "/products"
          }
        ) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4",
              "data-ocid": "wishlist.list",
              children: wishlistedProducts.map((product, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": `wishlist.item.${idx + 1}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                ProductCard,
                {
                  product,
                  isWishlisted: true,
                  onWishlistToggle: handleToggle
                }
              ) }, product.id))
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 bg-muted/40 rounded-xl border border-border p-5 flex flex-col sm:flex-row items-center justify-between gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-foreground", children: "Love everything in your list?" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground mt-0.5", children: "Add all in-stock pieces to your cart in one click." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                className: "gap-2 w-full sm:w-auto shrink-0",
                onClick: handleAddAll,
                "data-ocid": "wishlist.add_all_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "h-4 w-4" }),
                  "Add All to Cart"
                ]
              }
            )
          ] })
        ] })
      ] })
    }
  );
}
export {
  WishlistPage as default
};
