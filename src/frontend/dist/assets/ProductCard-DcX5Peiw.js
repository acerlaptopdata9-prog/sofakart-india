import { s as useCart, r as reactExports, j as jsxRuntimeExports, L as Link, H as Heart, l as Badge, B as Button, t as ShoppingCart } from "./index-CIMw5PEL.js";
import { S as Star } from "./star-CQl647UW.js";
function formatINR(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);
}
function ProductCard({
  product,
  onWishlistToggle,
  isWishlisted = false
}) {
  const { addToCart, isInCart } = useCart();
  const [imgError, setImgError] = reactExports.useState(false);
  const inCart = isInCart(product.id);
  const discount = product.originalPrice ? Math.round(
    (product.originalPrice - product.price) / product.originalPrice * 100
  ) : 0;
  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product.id, 1);
  };
  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onWishlistToggle == null ? void 0 : onWishlistToggle(product.id);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Link,
    {
      to: "/products/$id",
      params: { id: product.id },
      className: "group block bg-card rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-smooth",
      "data-ocid": "product.card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[4/3] bg-muted overflow-hidden", children: [
          !imgError ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: product.images[0],
              alt: product.name,
              className: "w-full h-full object-cover group-hover:scale-105 transition-smooth",
              onError: () => setImgError(true)
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl", children: "🛋️" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: handleWishlist,
              className: "absolute top-3 right-3 h-8 w-8 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center shadow-subtle hover:scale-110 transition-smooth",
              "aria-label": isWishlisted ? "Remove from wishlist" : "Add to wishlist",
              "data-ocid": "product.wishlist_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Heart,
                {
                  className: `h-4 w-4 transition-colors ${isWishlisted ? "fill-accent text-accent" : "text-muted-foreground"}`
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-3 left-3 flex flex-col gap-1", children: [
            discount >= 10 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                className: "text-[10px] px-1.5 py-0.5 bg-accent text-accent-foreground",
                "data-ocid": "product.discount_badge",
                children: [
                  "-",
                  discount,
                  "%"
                ]
              }
            ),
            product.tags.includes("bestseller") && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "secondary",
                className: "text-[10px] px-1.5 py-0.5",
                "data-ocid": "product.bestseller_badge",
                children: "Bestseller"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-body text-muted-foreground uppercase tracking-wider mb-1", children: product.category }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-base text-foreground mb-1 line-clamp-1", children: product.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-body mb-3", children: [
            product.dimensions.length,
            " × ",
            product.dimensions.width,
            " ×",
            " ",
            product.dimensions.height,
            " cm"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex", children: [0, 1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              Star,
              {
                className: `h-3 w-3 ${i < Math.floor(product.rating) ? "fill-accent text-accent" : "text-muted fill-muted"}`
              },
              i
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground font-body", children: [
              "(",
              product.reviewCount,
              ")"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-lg text-foreground", children: formatINR(product.price) }),
              product.originalPrice && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-through font-body", children: formatINR(product.originalPrice) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                variant: inCart ? "secondary" : "default",
                className: "shrink-0 text-xs h-8",
                onClick: handleAddToCart,
                "data-ocid": "product.add_to_cart_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "h-3.5 w-3.5 mr-1" }),
                  inCart ? "Added" : "Add"
                ]
              }
            )
          ] })
        ] })
      ]
    }
  );
}
export {
  ProductCard as P
};
