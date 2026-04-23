import { c as createLucideIcon, s as useCart, r as reactExports, j as jsxRuntimeExports, L as Link, X, p as Separator, B as Button, l as Badge } from "./index-CIMw5PEL.js";
import { E as EmptyState } from "./EmptyState-Dvf_L_Af.js";
import { f as formatINR } from "./PriceDisplay-KdjhdD9U.js";
import { I as Input } from "./input-RG8-X8Gn.js";
import { P as PRODUCTS } from "./useProducts-Dhx4fC6c.js";
import { M as Minus } from "./minus-BpUb7KF1.js";
import { P as Plus } from "./plus-CiJUqzMt.js";
import { T as Truck } from "./truck-CAWieSzw.js";
import { C as CircleCheck } from "./circle-check-B9d1AGet.js";
import { A as ArrowRight } from "./arrow-right-TtRqnFg7.js";
import "./shopping-bag-DaZ-l1Xe.js";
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
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const ShieldCheck = createLucideIcon("shield-check", __iconNode);
const PROMO_CODES = {
  NIDRA10: {
    code: "NIDRA10",
    isValid: true,
    discountType: "percent",
    discountValue: 10,
    minOrderAmount: 2e4,
    message: "10% off applied!"
  },
  FLAT5000: {
    code: "FLAT5000",
    isValid: true,
    discountType: "flat",
    discountValue: 5e3,
    minOrderAmount: 5e4,
    message: "₹5,000 off applied!"
  },
  WELCOME15: {
    code: "WELCOME15",
    isValid: true,
    discountType: "percent",
    discountValue: 15,
    minOrderAmount: 3e4,
    message: "15% welcome discount applied!"
  }
};
function CartPage() {
  const { items, totalItems, totalAmount, updateQuantity, removeFromCart } = useCart(PRODUCTS);
  const [promoCode, setPromoCode] = reactExports.useState("");
  const [appliedPromo, setAppliedPromo] = reactExports.useState(
    null
  );
  const [promoError, setPromoError] = reactExports.useState("");
  const [promoLoading, setPromoLoading] = reactExports.useState(false);
  const deliveryFee = totalAmount >= 5e4 ? 0 : 999;
  const discountAmount = appliedPromo ? appliedPromo.discountType === "percent" ? Math.round(totalAmount * appliedPromo.discountValue / 100) : appliedPromo.discountValue : 0;
  const finalAmount = totalAmount + deliveryFee - discountAmount;
  const handleApplyPromo = () => {
    if (!promoCode.trim()) return;
    setPromoLoading(true);
    setPromoError("");
    setTimeout(() => {
      const promo = PROMO_CODES[promoCode.toUpperCase()];
      if (!promo) {
        setPromoError("Invalid promo code. Please try again.");
        setAppliedPromo(null);
      } else if (promo.minOrderAmount && totalAmount < promo.minOrderAmount) {
        setPromoError(
          `Minimum order of ${formatINR(promo.minOrderAmount)} required for this code.`
        );
        setAppliedPromo(null);
      } else {
        setAppliedPromo(promo);
        setPromoError("");
      }
      setPromoLoading(false);
    }, 600);
  };
  const handleRemovePromo = () => {
    setAppliedPromo(null);
    setPromoCode("");
    setPromoError("");
  };
  if (totalItems === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-8 pb-20 lg:pb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, { variant: "cart" }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pb-24 lg:pb-0", "data-ocid": "cart.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-muted/40 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-2xl text-foreground", children: [
      "Shopping Cart",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground font-body font-normal text-base", children: [
        "(",
        totalItems,
        " ",
        totalItems === 1 ? "item" : "items",
        ")"
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-3 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "lg:col-span-2 flex flex-col gap-4",
          "data-ocid": "cart.items_list",
          children: [
            items.map((item, idx) => {
              const product = item.product;
              if (!product) return null;
              const itemTotal = product.price * item.quantity;
              return /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "bg-card rounded-2xl shadow-card border border-border/50 overflow-hidden",
                  "data-ocid": `cart.item.${idx + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Link,
                      {
                        to: "/products/$id",
                        params: { id: product.id },
                        className: "shrink-0 w-28 sm:w-36 h-28 sm:h-36 bg-muted overflow-hidden",
                        "data-ocid": `cart.item_link.${idx + 1}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "img",
                          {
                            src: product.images[0],
                            alt: product.name,
                            className: "w-full h-full object-cover hover:scale-105 transition-smooth",
                            onError: (e) => {
                              e.target.src = "/assets/images/placeholder.svg";
                            }
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 p-4 flex flex-col justify-between", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Link,
                            {
                              to: "/products/$id",
                              params: { id: product.id },
                              className: "font-display font-semibold text-sm sm:text-base text-foreground hover:text-primary transition-colors line-clamp-2 leading-snug",
                              children: product.name
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2 mt-1.5", children: [
                            item.color && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-xs font-body text-muted-foreground bg-muted rounded-full px-2 py-0.5", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "span",
                                {
                                  className: "w-2 h-2 rounded-full border border-border inline-block",
                                  style: {
                                    backgroundColor: item.color.toLowerCase()
                                  }
                                }
                              ),
                              item.color
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-body text-muted-foreground bg-muted rounded-full px-2 py-0.5", children: product.material })
                          ] })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            type: "button",
                            onClick: () => removeFromCart(item.productId, item.color),
                            className: "text-muted-foreground hover:text-destructive transition-colors shrink-0 p-1 rounded-lg hover:bg-destructive/10",
                            "aria-label": "Remove item from cart",
                            "data-ocid": `cart.remove_button.${idx + 1}`,
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-3 gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center border border-border rounded-xl overflow-hidden shadow-subtle", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "button",
                            {
                              type: "button",
                              onClick: () => updateQuantity(
                                item.productId,
                                item.quantity - 1,
                                item.color
                              ),
                              className: "w-9 h-9 flex items-center justify-center hover:bg-muted transition-colors text-foreground disabled:opacity-40",
                              "aria-label": "Decrease quantity",
                              "data-ocid": `cart.qty_decrease.${idx + 1}`,
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "h-3 w-3" })
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-9 text-center font-body font-semibold text-sm text-foreground", children: item.quantity }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "button",
                            {
                              type: "button",
                              onClick: () => updateQuantity(
                                item.productId,
                                item.quantity + 1,
                                item.color
                              ),
                              className: "w-9 h-9 flex items-center justify-center hover:bg-muted transition-colors text-foreground",
                              "aria-label": "Increase quantity",
                              "data-ocid": `cart.qty_increase.${idx + 1}`,
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3 w-3" })
                            }
                          )
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-base text-foreground", children: formatINR(itemTotal) }),
                          item.quantity > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-body text-muted-foreground", children: [
                            formatINR(product.price),
                            " each"
                          ] })
                        ] })
                      ] })
                    ] })
                  ] })
                },
                `${item.productId}-${item.color ?? "default"}`
              );
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-3 mt-2", children: [
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { className: "h-4 w-4" }),
                text: "Free delivery on orders above ₹50,000"
              },
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-4 w-4" }),
                text: "5-year warranty on all sofas"
              },
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4" }),
                text: "Easy 30-day returns"
              }
            ].map((badge) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center gap-2 bg-muted/50 rounded-xl p-3 text-xs font-body text-muted-foreground",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary shrink-0", children: badge.icon }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: badge.text })
                ]
              },
              badge.text
            )) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "lg:col-span-1 hidden lg:block",
          "data-ocid": "cart.summary",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl shadow-card border border-border/50 sticky top-28 overflow-hidden", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6 border-b border-border/50", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-lg text-foreground", children: "Order Summary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3 text-sm font-body", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                    "Subtotal (",
                    totalItems,
                    " ",
                    totalItems === 1 ? "item" : "items",
                    ")"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: formatINR(totalAmount) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Delivery" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: deliveryFee === 0 ? "font-semibold text-accent" : "font-semibold",
                      children: deliveryFee === 0 ? "FREE" : formatINR(deliveryFee)
                    }
                  )
                ] }),
                deliveryFee > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground bg-muted/50 rounded-lg px-3 py-2", children: [
                  "Add ",
                  formatINR(5e4 - totalAmount),
                  " more for free delivery"
                ] }),
                appliedPromo && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-accent", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3 w-3" }),
                    appliedPromo.code
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold", children: [
                    "−",
                    formatINR(discountAmount)
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-foreground font-bold text-lg", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display", children: "Total" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display", children: formatINR(finalAmount) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "cart.promo_section", children: [
                appliedPromo ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between bg-accent/10 border border-accent/30 rounded-xl px-4 py-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4 text-accent" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body font-semibold text-accent", children: appliedPromo.code }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground", children: appliedPromo.message })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: handleRemovePromo,
                      className: "text-muted-foreground hover:text-destructive transition-colors",
                      "aria-label": "Remove promo code",
                      "data-ocid": "cart.promo_remove_button",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
                    }
                  )
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      placeholder: "Promo code",
                      value: promoCode,
                      onChange: (e) => setPromoCode(e.target.value.toUpperCase()),
                      onKeyDown: (e) => e.key === "Enter" && handleApplyPromo(),
                      className: "flex-1 text-sm uppercase placeholder:normal-case",
                      "data-ocid": "cart.promo_input"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "button",
                      variant: "outline",
                      onClick: handleApplyPromo,
                      disabled: promoLoading || !promoCode.trim(),
                      className: "shrink-0",
                      "data-ocid": "cart.promo_apply_button",
                      children: promoLoading ? "..." : "Apply"
                    }
                  )
                ] }),
                promoError && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs text-destructive mt-1.5 font-body",
                    "data-ocid": "cart.promo_error",
                    children: promoError
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1.5 font-body", children: "Try: NIDRA10 · FLAT5000 · WELCOME15" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/checkout",
                  className: "block",
                  "data-ocid": "cart.checkout_link",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      className: "w-full h-12 font-display font-semibold text-base",
                      size: "lg",
                      "data-ocid": "cart.checkout_button",
                      children: [
                        "Proceed to Checkout ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-2 h-4 w-4" })
                      ]
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/products",
                  className: "block text-center text-sm font-body text-primary hover:underline",
                  "data-ocid": "cart.continue_shopping_link",
                  children: "Continue Shopping"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-2 border-t border-border/50", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-body text-muted-foreground text-center mb-2 uppercase tracking-wider", children: "Secure Payment Via" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center gap-1.5 flex-wrap", children: ["UPI", "VISA", "MC", "RuPay", "Amex", "GPay"].map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "secondary",
                    className: "text-[10px] font-mono px-1.5 py-0.5",
                    children: m
                  },
                  m
                )) })
              ] })
            ] })
          ] })
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "fixed bottom-0 left-0 right-0 lg:hidden bg-card border-t border-border shadow-elevated z-40",
        "data-ocid": "cart.mobile_sticky_bar",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-body text-muted-foreground", children: "Total amount" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-lg text-foreground", children: formatINR(finalAmount) }),
            deliveryFee === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-body text-accent", children: "Free delivery included" }),
            discountAmount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] font-body text-accent", children: [
              "You save ",
              formatINR(discountAmount)
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/checkout", "data-ocid": "cart.mobile_checkout_link", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              className: "h-11 px-6 font-display font-semibold",
              "data-ocid": "cart.mobile_checkout_button",
              children: [
                "Checkout ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-1.5 h-4 w-4" })
              ]
            }
          ) })
        ] }) })
      }
    )
  ] });
}
export {
  CartPage as default
};
