import { j as jsxRuntimeExports } from "./index-CIMw5PEL.js";
const sizeMap = {
  sm: { price: "text-sm", original: "text-xs", discount: "text-[10px]" },
  md: { price: "text-base", original: "text-xs", discount: "text-xs" },
  lg: { price: "text-xl", original: "text-sm", discount: "text-xs" },
  xl: { price: "text-3xl", original: "text-base", discount: "text-sm" }
};
function formatINR(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);
}
function PriceDisplay({
  amount,
  originalAmount,
  size = "md",
  className = "",
  showDiscount = true
}) {
  const styles = sizeMap[size];
  const discount = originalAmount && showDiscount ? Math.round((originalAmount - amount) / originalAmount * 100) : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex items-baseline gap-2 flex-wrap ${className}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: `font-display font-bold text-foreground ${styles.price}`,
        children: formatINR(amount)
      }
    ),
    originalAmount && originalAmount > amount && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: `font-body text-muted-foreground line-through ${styles.original}`,
        children: formatINR(originalAmount)
      }
    ),
    discount >= 5 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "span",
      {
        className: `font-body text-accent font-semibold ${styles.discount}`,
        children: [
          discount,
          "% off"
        ]
      }
    )
  ] });
}
export {
  PriceDisplay as P,
  formatINR as f
};
