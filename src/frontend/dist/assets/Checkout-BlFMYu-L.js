import { c as createLucideIcon, r as reactExports, v as useControllableState, j as jsxRuntimeExports, a as Primitive, u as useComposedRefs, e as composeEventHandlers, b as Presence, d as createContextScope, h as cn, w as useRouter, s as useCart, l as Badge, L as Link, B as Button, p as Separator, P as Package } from "./index-CIMw5PEL.js";
import { A as AddressForm } from "./AddressForm-dvkgQBgi.js";
import { f as formatINR } from "./PriceDisplay-KdjhdD9U.js";
import { u as useDirection, L as Label } from "./index-4ZIdFjv3.js";
import { R as Root, I as Item, c as createRovingFocusGroupScope, u as usePrevious, a as useSize, S as Select, b as SelectTrigger, d as SelectValue, e as SelectContent, f as SelectItem } from "./index-CVGoeDXr.js";
import { C as Circle } from "./circle-CysHE51H.js";
import { P as PRODUCTS } from "./useProducts-Dhx4fC6c.js";
import { C as Check } from "./check-Ij9chX_0.js";
import { T as Truck } from "./truck-CAWieSzw.js";
import { M as MapPin } from "./map-pin-fOYxDG5_.js";
import { C as CircleCheck } from "./circle-check-B9d1AGet.js";
import { A as ArrowLeft } from "./arrow-left-CtFEplYi.js";
import { A as ArrowRight } from "./arrow-right-TtRqnFg7.js";
import { C as CreditCard } from "./credit-card-D_hT1BIl.js";
import { S as ShoppingBag } from "./shopping-bag-DaZ-l1Xe.js";
import "./input-RG8-X8Gn.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z", key: "1b4qmf" }],
  ["path", { d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2", key: "i71pzd" }],
  ["path", { d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2", key: "10jefs" }],
  ["path", { d: "M10 6h4", key: "1itunk" }],
  ["path", { d: "M10 10h4", key: "tcdvrf" }],
  ["path", { d: "M10 14h4", key: "kelpxr" }],
  ["path", { d: "M10 18h4", key: "1ulq68" }]
];
const Building2 = createLucideIcon("building-2", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2", key: "1yt0o3" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }]
];
const Smartphone = createLucideIcon("smartphone", __iconNode$1);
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
      d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
      key: "18etb6"
    }
  ],
  ["path", { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4", key: "xoc0q4" }]
];
const Wallet = createLucideIcon("wallet", __iconNode);
var RADIO_NAME = "Radio";
var [createRadioContext, createRadioScope] = createContextScope(RADIO_NAME);
var [RadioProvider, useRadioContext] = createRadioContext(RADIO_NAME);
var Radio = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeRadio,
      name,
      checked = false,
      required,
      disabled,
      value = "on",
      onCheck,
      form,
      ...radioProps
    } = props;
    const [button, setButton] = reactExports.useState(null);
    const composedRefs = useComposedRefs(forwardedRef, (node) => setButton(node));
    const hasConsumerStoppedPropagationRef = reactExports.useRef(false);
    const isFormControl = button ? form || !!button.closest("form") : true;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(RadioProvider, { scope: __scopeRadio, checked, disabled, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Primitive.button,
        {
          type: "button",
          role: "radio",
          "aria-checked": checked,
          "data-state": getState(checked),
          "data-disabled": disabled ? "" : void 0,
          disabled,
          value,
          ...radioProps,
          ref: composedRefs,
          onClick: composeEventHandlers(props.onClick, (event) => {
            if (!checked) onCheck == null ? void 0 : onCheck();
            if (isFormControl) {
              hasConsumerStoppedPropagationRef.current = event.isPropagationStopped();
              if (!hasConsumerStoppedPropagationRef.current) event.stopPropagation();
            }
          })
        }
      ),
      isFormControl && /* @__PURE__ */ jsxRuntimeExports.jsx(
        RadioBubbleInput,
        {
          control: button,
          bubbles: !hasConsumerStoppedPropagationRef.current,
          name,
          value,
          checked,
          required,
          disabled,
          form,
          style: { transform: "translateX(-100%)" }
        }
      )
    ] });
  }
);
Radio.displayName = RADIO_NAME;
var INDICATOR_NAME = "RadioIndicator";
var RadioIndicator = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeRadio, forceMount, ...indicatorProps } = props;
    const context = useRadioContext(INDICATOR_NAME, __scopeRadio);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Presence, { present: forceMount || context.checked, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.span,
      {
        "data-state": getState(context.checked),
        "data-disabled": context.disabled ? "" : void 0,
        ...indicatorProps,
        ref: forwardedRef
      }
    ) });
  }
);
RadioIndicator.displayName = INDICATOR_NAME;
var BUBBLE_INPUT_NAME = "RadioBubbleInput";
var RadioBubbleInput = reactExports.forwardRef(
  ({
    __scopeRadio,
    control,
    checked,
    bubbles = true,
    ...props
  }, forwardedRef) => {
    const ref = reactExports.useRef(null);
    const composedRefs = useComposedRefs(ref, forwardedRef);
    const prevChecked = usePrevious(checked);
    const controlSize = useSize(control);
    reactExports.useEffect(() => {
      const input = ref.current;
      if (!input) return;
      const inputProto = window.HTMLInputElement.prototype;
      const descriptor = Object.getOwnPropertyDescriptor(
        inputProto,
        "checked"
      );
      const setChecked = descriptor.set;
      if (prevChecked !== checked && setChecked) {
        const event = new Event("click", { bubbles });
        setChecked.call(input, checked);
        input.dispatchEvent(event);
      }
    }, [prevChecked, checked, bubbles]);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.input,
      {
        type: "radio",
        "aria-hidden": true,
        defaultChecked: checked,
        ...props,
        tabIndex: -1,
        ref: composedRefs,
        style: {
          ...props.style,
          ...controlSize,
          position: "absolute",
          pointerEvents: "none",
          opacity: 0,
          margin: 0
        }
      }
    );
  }
);
RadioBubbleInput.displayName = BUBBLE_INPUT_NAME;
function getState(checked) {
  return checked ? "checked" : "unchecked";
}
var ARROW_KEYS = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"];
var RADIO_GROUP_NAME = "RadioGroup";
var [createRadioGroupContext] = createContextScope(RADIO_GROUP_NAME, [
  createRovingFocusGroupScope,
  createRadioScope
]);
var useRovingFocusGroupScope = createRovingFocusGroupScope();
var useRadioScope = createRadioScope();
var [RadioGroupProvider, useRadioGroupContext] = createRadioGroupContext(RADIO_GROUP_NAME);
var RadioGroup$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeRadioGroup,
      name,
      defaultValue,
      value: valueProp,
      required = false,
      disabled = false,
      orientation,
      dir,
      loop = true,
      onValueChange,
      ...groupProps
    } = props;
    const rovingFocusGroupScope = useRovingFocusGroupScope(__scopeRadioGroup);
    const direction = useDirection(dir);
    const [value, setValue] = useControllableState({
      prop: valueProp,
      defaultProp: defaultValue ?? null,
      onChange: onValueChange,
      caller: RADIO_GROUP_NAME
    });
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      RadioGroupProvider,
      {
        scope: __scopeRadioGroup,
        name,
        required,
        disabled,
        value,
        onValueChange: setValue,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Root,
          {
            asChild: true,
            ...rovingFocusGroupScope,
            orientation,
            dir: direction,
            loop,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Primitive.div,
              {
                role: "radiogroup",
                "aria-required": required,
                "aria-orientation": orientation,
                "data-disabled": disabled ? "" : void 0,
                dir: direction,
                ...groupProps,
                ref: forwardedRef
              }
            )
          }
        )
      }
    );
  }
);
RadioGroup$1.displayName = RADIO_GROUP_NAME;
var ITEM_NAME = "RadioGroupItem";
var RadioGroupItem$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeRadioGroup, disabled, ...itemProps } = props;
    const context = useRadioGroupContext(ITEM_NAME, __scopeRadioGroup);
    const isDisabled = context.disabled || disabled;
    const rovingFocusGroupScope = useRovingFocusGroupScope(__scopeRadioGroup);
    const radioScope = useRadioScope(__scopeRadioGroup);
    const ref = reactExports.useRef(null);
    const composedRefs = useComposedRefs(forwardedRef, ref);
    const checked = context.value === itemProps.value;
    const isArrowKeyPressedRef = reactExports.useRef(false);
    reactExports.useEffect(() => {
      const handleKeyDown = (event) => {
        if (ARROW_KEYS.includes(event.key)) {
          isArrowKeyPressedRef.current = true;
        }
      };
      const handleKeyUp = () => isArrowKeyPressedRef.current = false;
      document.addEventListener("keydown", handleKeyDown);
      document.addEventListener("keyup", handleKeyUp);
      return () => {
        document.removeEventListener("keydown", handleKeyDown);
        document.removeEventListener("keyup", handleKeyUp);
      };
    }, []);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Item,
      {
        asChild: true,
        ...rovingFocusGroupScope,
        focusable: !isDisabled,
        active: checked,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Radio,
          {
            disabled: isDisabled,
            required: context.required,
            checked,
            ...radioScope,
            ...itemProps,
            name: context.name,
            ref: composedRefs,
            onCheck: () => context.onValueChange(itemProps.value),
            onKeyDown: composeEventHandlers((event) => {
              if (event.key === "Enter") event.preventDefault();
            }),
            onFocus: composeEventHandlers(itemProps.onFocus, () => {
              var _a;
              if (isArrowKeyPressedRef.current) (_a = ref.current) == null ? void 0 : _a.click();
            })
          }
        )
      }
    );
  }
);
RadioGroupItem$1.displayName = ITEM_NAME;
var INDICATOR_NAME2 = "RadioGroupIndicator";
var RadioGroupIndicator = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeRadioGroup, ...indicatorProps } = props;
    const radioScope = useRadioScope(__scopeRadioGroup);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(RadioIndicator, { ...radioScope, ...indicatorProps, ref: forwardedRef });
  }
);
RadioGroupIndicator.displayName = INDICATOR_NAME2;
var Root2 = RadioGroup$1;
var Item2 = RadioGroupItem$1;
var Indicator = RadioGroupIndicator;
function RadioGroup({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root2,
    {
      "data-slot": "radio-group",
      className: cn("grid gap-3", className),
      ...props
    }
  );
}
function RadioGroupItem({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Item2,
    {
      "data-slot": "radio-group-item",
      className: cn(
        "border-input text-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 aspect-square size-4 shrink-0 rounded-full border shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Indicator,
        {
          "data-slot": "radio-group-indicator",
          className: "relative flex items-center justify-center",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Circle, { className: "fill-primary absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2" })
        }
      )
    }
  );
}
const STEP_LABELS = ["Delivery", "Payment", "Review"];
const UPI_APPS = [
  { id: "googlepay", label: "Google Pay", icon: "G" },
  { id: "phonepe", label: "PhonePe", icon: "P" },
  { id: "paytm_upi", label: "Paytm UPI", icon: "₽" },
  { id: "bhim", label: "BHIM UPI", icon: "B" },
  { id: "other_upi", label: "Other UPI ID", icon: "@" }
];
const NET_BANKING_BANKS = [
  "State Bank of India",
  "HDFC Bank",
  "ICICI Bank",
  "Axis Bank",
  "Kotak Mahindra Bank",
  "Punjab National Bank",
  "Bank of Baroda",
  "Canara Bank",
  "Union Bank of India",
  "IndusInd Bank",
  "Yes Bank",
  "IDBI Bank",
  "Federal Bank",
  "South Indian Bank",
  "Other Bank"
];
const EMI_OPTIONS = [
  { months: 6, label: "6 months", interest: "No cost EMI", monthlyRate: 0 },
  { months: 9, label: "9 months", interest: "No cost EMI", monthlyRate: 0 },
  { months: 12, label: "12 months", interest: "1.5% p.m.", monthlyRate: 1.5 },
  { months: 18, label: "18 months", interest: "1.75% p.m.", monthlyRate: 1.75 },
  { months: 24, label: "24 months", interest: "2% p.m.", monthlyRate: 2 }
];
const WALLET_OPTIONS = [
  { id: "paytm", label: "Paytm Wallet" },
  { id: "amazonpay", label: "Amazon Pay" },
  { id: "mobikwik", label: "MobiKwik" },
  { id: "freecharge", label: "Freecharge" }
];
const PAYMENT_METHODS = [
  {
    id: "upi",
    label: "UPI",
    desc: "Google Pay, PhonePe, Paytm, BHIM",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Smartphone, { className: "h-5 w-5" })
  },
  {
    id: "card",
    label: "Credit / Debit Card",
    desc: "Visa, Mastercard, RuPay, Amex",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "h-5 w-5" })
  },
  {
    id: "netbanking",
    label: "Net Banking",
    desc: "All major Indian banks",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "h-5 w-5" })
  },
  {
    id: "emi",
    label: "EMI",
    desc: "No-cost EMI on 6 & 9 months",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "h-5 w-5" })
  },
  {
    id: "wallet",
    label: "Wallets",
    desc: "Paytm, Amazon Pay, MobiKwik",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "h-5 w-5" })
  },
  {
    id: "cod",
    label: "Cash on Delivery",
    desc: "Pay when your sofa arrives",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-5 w-5" })
  }
];
function StepIndicator({ currentStep }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "flex items-center gap-0",
      "data-ocid": "checkout.step_indicator",
      children: STEP_LABELS.map((label, idx) => {
        const stepNum = idx + 1;
        const isCompleted = currentStep > stepNum;
        const isActive = currentStep === stepNum;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-smooth ${isCompleted ? "bg-accent text-accent-foreground" : isActive ? "bg-primary text-primary-foreground shadow-elevated" : "bg-muted text-muted-foreground"}`,
                "data-ocid": `checkout.step_${stepNum}`,
                children: isCompleted ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3.5 w-3.5" }) : stepNum
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `text-xs font-body whitespace-nowrap ${isActive ? "text-foreground font-semibold" : "text-muted-foreground"}`,
                children: label
              }
            )
          ] }),
          idx < STEP_LABELS.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `w-12 sm:w-20 h-px mx-2 mb-4 transition-smooth ${currentStep > stepNum ? "bg-accent" : "bg-border"}`
            }
          )
        ] }, label);
      })
    }
  );
}
function OrderSidebar({
  items,
  totalAmount,
  deliveryFee,
  finalAmount
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl shadow-card border border-border/50 sticky top-28 overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 py-4 border-b border-border/50 bg-muted/30", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-semibold text-base text-foreground flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "h-4 w-4 text-primary" }),
      "Order Summary"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3 max-h-56 overflow-y-auto mb-4", children: items.map((item, idx) => {
        const product = item.product;
        if (!product) return null;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex gap-3 items-center",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl overflow-hidden bg-muted shrink-0 border border-border/50", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: product.images[0],
                  alt: product.name,
                  className: "w-full h-full object-cover",
                  onError: (e) => {
                    e.target.src = "/assets/images/placeholder.svg";
                  }
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body font-semibold text-foreground line-clamp-1", children: product.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-body text-muted-foreground", children: [
                  "Qty: ",
                  item.quantity,
                  item.color ? ` · ${item.color}` : ""
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body font-bold text-foreground shrink-0", children: formatINR(product.price * item.quantity) })
            ]
          },
          `${item.productId}-${item.color ?? "default"}-${idx}`
        );
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "mb-3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 text-sm font-body", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Subtotal" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: formatINR(totalAmount) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Delivery" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: deliveryFee === 0 ? "font-semibold text-accent" : "font-semibold",
              children: deliveryFee === 0 ? "FREE" : formatINR(deliveryFee)
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-bold text-base", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display", children: "Total" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display", children: formatINR(finalAmount) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 pt-4 border-t border-border/50 flex items-center gap-2 text-xs font-body text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { className: "h-3.5 w-3.5 text-accent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Estimated delivery: 7–14 working days" })
      ] })
    ] })
  ] });
}
function CheckoutPage() {
  const router = useRouter();
  const { items, totalAmount, clearCart } = useCart(PRODUCTS);
  const [step, setStep] = reactExports.useState(1);
  const [savedAddress, setSavedAddress] = reactExports.useState(null);
  const [paymentMethod, setPaymentMethod] = reactExports.useState("upi");
  const [selectedUpiApp, setSelectedUpiApp] = reactExports.useState("googlepay");
  const [selectedBank, setSelectedBank] = reactExports.useState("");
  const [selectedEmiMonths, setSelectedEmiMonths] = reactExports.useState(6);
  const [selectedWallet, setSelectedWallet] = reactExports.useState("paytm");
  const [orderId] = reactExports.useState(`NL${Date.now().toString().slice(-8)}`);
  const [isPlacingOrder, setIsPlacingOrder] = reactExports.useState(false);
  const [orderConfirmed, setOrderConfirmed] = reactExports.useState(false);
  const [animateCheck, setAnimateCheck] = reactExports.useState(false);
  const deliveryFee = totalAmount >= 5e4 ? 0 : 999;
  const finalAmount = totalAmount + deliveryFee;
  const estimatedDelivery = (() => {
    const d = /* @__PURE__ */ new Date();
    d.setDate(d.getDate() + 10);
    return d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  })();
  const handleAddressSubmit = (data) => {
    setSavedAddress(data);
    setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const handleContinueToReview = () => {
    setStep(3);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const handlePlaceOrder = () => {
    setIsPlacingOrder(true);
    setTimeout(() => {
      clearCart();
      setIsPlacingOrder(false);
      setOrderConfirmed(true);
      setTimeout(() => setAnimateCheck(true), 100);
    }, 1500);
  };
  const getPaymentLabel = () => {
    var _a, _b;
    switch (paymentMethod) {
      case "upi":
        return ((_a = UPI_APPS.find((a) => a.id === selectedUpiApp)) == null ? void 0 : _a.label) ?? "UPI";
      case "card":
        return "Credit / Debit Card";
      case "netbanking":
        return selectedBank ? `Net Banking – ${selectedBank}` : "Net Banking";
      case "emi":
        return `EMI – ${selectedEmiMonths} months`;
      case "wallet":
        return ((_b = WALLET_OPTIONS.find((w) => w.id === selectedWallet)) == null ? void 0 : _b.label) ?? "Wallet";
      case "cod":
        return "Cash on Delivery";
      default:
        return paymentMethod;
    }
  };
  reactExports.useEffect(() => {
    if (items.length === 0 && !orderConfirmed) {
      router.navigate({ to: "/cart" });
    }
  }, [items.length, orderConfirmed, router]);
  if (orderConfirmed) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "min-h-[80vh] flex items-center justify-center px-4",
        "data-ocid": "checkout.confirmation",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md w-full text-center py-12", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 transition-all duration-700 ${animateCheck ? "bg-accent/20 scale-100" : "bg-muted scale-75 opacity-0"}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `w-16 h-16 rounded-full bg-accent flex items-center justify-center transition-all duration-500 delay-200 ${animateCheck ? "scale-100 opacity-100" : "scale-50 opacity-0"}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-8 w-8 text-accent-foreground" })
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: `transition-all duration-500 delay-300 ${animateCheck ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "mb-3 font-body text-xs", children: "Order Confirmed" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-3xl text-foreground mb-2", children: "Thank you!" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-muted-foreground mb-1", children: "Your order has been placed successfully." }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-body text-sm text-muted-foreground mb-6", children: [
                  "Order ID:",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "font-mono text-foreground", children: orderId })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl border border-border/50 shadow-card p-5 text-left mb-6 space-y-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { className: "h-4 w-4 text-accent mt-0.5 shrink-0" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground uppercase tracking-wider", children: "Estimated Delivery" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body font-semibold text-sm text-foreground", children: estimatedDelivery })
                    ] })
                  ] }),
                  savedAddress && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-4 w-4 text-primary mt-0.5 shrink-0" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground uppercase tracking-wider", children: "Delivery Address" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body font-semibold text-sm text-foreground", children: savedAddress.fullName }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-body text-xs text-muted-foreground", children: [
                        savedAddress.line1,
                        ", ",
                        savedAddress.city,
                        ",",
                        " ",
                        savedAddress.state
                      ] })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4 text-accent mt-0.5 shrink-0" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground uppercase tracking-wider", children: "Payment" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body font-semibold text-sm text-foreground", children: getPaymentLabel() }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-body text-xs text-muted-foreground", children: [
                        formatINR(finalAmount),
                        " paid"
                      ] })
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground mb-6", children: "You will receive an SMS and WhatsApp confirmation on your registered mobile number." }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 justify-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/orders", "data-ocid": "checkout.track_order_link", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      className: "w-full sm:w-auto",
                      "data-ocid": "checkout.track_order_button",
                      children: "Track Order"
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", "data-ocid": "checkout.continue_link", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "outline",
                      className: "w-full sm:w-auto",
                      "data-ocid": "checkout.continue_button",
                      children: "Continue Shopping"
                    }
                  ) })
                ] })
              ]
            }
          )
        ] })
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pb-16 lg:pb-0", "data-ocid": "checkout.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-muted/40 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Link,
      {
        to: "/cart",
        className: "inline-flex items-center gap-1 text-sm font-body text-muted-foreground hover:text-foreground transition-colors",
        "data-ocid": "checkout.back_link",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-3.5 w-3.5" }),
          " Back to Cart"
        ]
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-6 max-w-5xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Checkout" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StepIndicator, { currentStep: step })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-3 gap-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-4", children: [
          step === 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-card rounded-2xl border border-border/50 shadow-card overflow-hidden",
              "data-ocid": "checkout.delivery_step",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-4 border-b border-border/50 bg-muted/30 flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold", children: "1" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-lg text-foreground", children: "Delivery Address" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  AddressForm,
                  {
                    onSubmit: handleAddressSubmit,
                    submitLabel: "Continue to Payment",
                    defaultValues: savedAddress ?? void 0
                  }
                ) })
              ]
            }
          ),
          step > 1 && savedAddress && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "bg-card rounded-2xl border border-border/50 shadow-card overflow-hidden",
              "data-ocid": "checkout.address_summary",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-4 flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-full bg-accent text-accent-foreground flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3.5 w-3.5" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground uppercase tracking-wider", children: "Delivering to" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body font-semibold text-sm text-foreground", children: savedAddress.fullName }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-body text-xs text-muted-foreground", children: [
                      savedAddress.line1,
                      ", ",
                      savedAddress.city,
                      ",",
                      " ",
                      savedAddress.state,
                      " – ",
                      savedAddress.pincode
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    variant: "ghost",
                    size: "sm",
                    onClick: () => setStep(1),
                    className: "text-primary text-xs shrink-0",
                    "data-ocid": "checkout.edit_address_button",
                    children: "Edit"
                  }
                )
              ] })
            }
          ),
          step === 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-card rounded-2xl border border-border/50 shadow-card overflow-hidden",
              "data-ocid": "checkout.payment_step",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-4 border-b border-border/50 bg-muted/30 flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold", children: "2" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-lg text-foreground", children: "Payment Method" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    RadioGroup,
                    {
                      value: paymentMethod,
                      onValueChange: setPaymentMethod,
                      className: "space-y-2",
                      "data-ocid": "checkout.payment_methods",
                      children: PAYMENT_METHODS.map((method) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `flex items-center gap-3 p-4 rounded-xl border transition-smooth cursor-pointer w-full text-left ${paymentMethod === method.id ? "border-primary bg-primary/5 shadow-subtle" : "border-border hover:border-primary/50 hover:bg-muted/30"}`,
                            onClick: () => setPaymentMethod(method.id),
                            "data-ocid": `checkout.payment_option.${method.id}`,
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(RadioGroupItem, { value: method.id, id: method.id }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "span",
                                {
                                  className: `shrink-0 ${paymentMethod === method.id ? "text-primary" : "text-muted-foreground"}`,
                                  children: method.icon
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                Label,
                                {
                                  htmlFor: method.id,
                                  className: "flex-1 cursor-pointer",
                                  children: [
                                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body font-semibold text-sm text-foreground block", children: method.label }),
                                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-body text-muted-foreground", children: method.desc })
                                  ]
                                }
                              ),
                              method.id === "upi" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                                Badge,
                                {
                                  variant: "secondary",
                                  className: "text-[10px] shrink-0",
                                  children: "Popular"
                                }
                              ),
                              method.id === "cod" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                                Badge,
                                {
                                  variant: "outline",
                                  className: "text-[10px] shrink-0",
                                  children: "+₹50 fee"
                                }
                              )
                            ]
                          }
                        ),
                        paymentMethod === "upi" && method.id === "upi" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: "mt-2 ml-4 grid grid-cols-2 sm:grid-cols-3 gap-2",
                            "data-ocid": "checkout.upi_apps",
                            children: UPI_APPS.map((app) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              "button",
                              {
                                type: "button",
                                className: `flex items-center gap-2 px-3 py-2.5 rounded-xl border text-sm font-body transition-smooth ${selectedUpiApp === app.id ? "border-primary bg-primary/5 text-foreground font-semibold" : "border-border text-muted-foreground hover:border-primary/40"}`,
                                onClick: () => setSelectedUpiApp(app.id),
                                "data-ocid": `checkout.upi_app.${app.id}`,
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-6 h-6 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-xs font-bold", children: app.icon }),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: app.label })
                                ]
                              },
                              app.id
                            ))
                          }
                        ),
                        paymentMethod === "netbanking" && method.id === "netbanking" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: "mt-2 ml-4",
                            "data-ocid": "checkout.netbanking_bank",
                            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              Select,
                              {
                                value: selectedBank,
                                onValueChange: setSelectedBank,
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "checkout.bank_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select your bank" }) }),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: NET_BANKING_BANKS.map((bank) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: bank, children: bank }, bank)) })
                                ]
                              }
                            )
                          }
                        ),
                        paymentMethod === "emi" && method.id === "emi" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: "mt-2 ml-4 grid grid-cols-2 sm:grid-cols-3 gap-2",
                            "data-ocid": "checkout.emi_options",
                            children: EMI_OPTIONS.map((opt) => {
                              const monthly = opt.monthlyRate === 0 ? Math.round(finalAmount / opt.months) : Math.round(
                                finalAmount * (1 + opt.monthlyRate / 100 * opt.months) / opt.months
                              );
                              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                "button",
                                {
                                  type: "button",
                                  className: `flex flex-col px-3 py-2.5 rounded-xl border text-left transition-smooth ${selectedEmiMonths === opt.months ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"}`,
                                  onClick: () => setSelectedEmiMonths(opt.months),
                                  "data-ocid": `checkout.emi_option.${opt.months}`,
                                  children: [
                                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-body font-semibold text-foreground", children: opt.label }),
                                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-body text-muted-foreground", children: [
                                      formatINR(monthly),
                                      "/mo"
                                    ] }),
                                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      "span",
                                      {
                                        className: `text-[10px] font-body ${opt.monthlyRate === 0 ? "text-accent" : "text-muted-foreground"}`,
                                        children: opt.interest
                                      }
                                    )
                                  ]
                                },
                                opt.months
                              );
                            })
                          }
                        ),
                        paymentMethod === "wallet" && method.id === "wallet" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: "mt-2 ml-4 grid grid-cols-2 gap-2",
                            "data-ocid": "checkout.wallet_options",
                            children: WALLET_OPTIONS.map((wallet) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              "button",
                              {
                                type: "button",
                                className: `flex items-center gap-2 px-3 py-2.5 rounded-xl border text-sm font-body transition-smooth ${selectedWallet === wallet.id ? "border-primary bg-primary/5 text-foreground font-semibold" : "border-border text-muted-foreground hover:border-primary/40"}`,
                                onClick: () => setSelectedWallet(wallet.id),
                                "data-ocid": `checkout.wallet_option.${wallet.id}`,
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "h-3.5 w-3.5" }),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: wallet.label })
                                ]
                              },
                              wallet.id
                            ))
                          }
                        )
                      ] }, method.id))
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      type: "button",
                      className: "w-full h-12 font-display font-semibold text-base mt-2",
                      size: "lg",
                      onClick: handleContinueToReview,
                      "data-ocid": "checkout.continue_to_review_button",
                      children: [
                        "Review Order ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-2 h-4 w-4" })
                      ]
                    }
                  )
                ] })
              ]
            }
          ),
          step === 3 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "bg-card rounded-2xl border border-border/50 shadow-card overflow-hidden",
              "data-ocid": "checkout.payment_summary",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-4 flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-full bg-accent text-accent-foreground flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3.5 w-3.5" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground uppercase tracking-wider", children: "Payment via" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body font-semibold text-sm text-foreground", children: getPaymentLabel() })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    variant: "ghost",
                    size: "sm",
                    onClick: () => setStep(2),
                    className: "text-primary text-xs",
                    "data-ocid": "checkout.edit_payment_button",
                    children: "Edit"
                  }
                )
              ] })
            }
          ),
          step === 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-card rounded-2xl border border-border/50 shadow-card overflow-hidden",
              "data-ocid": "checkout.review_step",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-4 border-b border-border/50 bg-muted/30 flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold", children: "3" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-lg text-foreground", children: "Review & Place Order" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-body text-muted-foreground uppercase tracking-wider mb-3", children: [
                      "Your Items (",
                      items.length,
                      ")"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: items.map((item, idx) => {
                      const product = item.product;
                      if (!product) return null;
                      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          className: "flex gap-3 items-center bg-muted/30 rounded-xl p-3",
                          "data-ocid": `checkout.review_item.${idx + 1}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-xl overflow-hidden bg-muted shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "img",
                              {
                                src: product.images[0],
                                alt: product.name,
                                className: "w-full h-full object-cover",
                                onError: (e) => {
                                  e.target.src = "/assets/images/placeholder.svg";
                                }
                              }
                            ) }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body font-semibold text-foreground line-clamp-1", children: product.name }),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-body text-muted-foreground", children: [
                                "Qty: ",
                                item.quantity,
                                item.color ? ` · ${item.color}` : "",
                                " · ",
                                product.material
                              ] })
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body font-bold text-foreground shrink-0", children: formatINR(product.price * item.quantity) })
                          ]
                        },
                        `${item.productId}-${item.color ?? "default"}-${idx}`
                      );
                    }) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
                    savedAddress && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/30 rounded-xl p-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-body text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3 w-3" }),
                        " Delivery Address"
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body font-semibold text-sm text-foreground", children: savedAddress.fullName }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-body text-xs text-muted-foreground leading-relaxed", children: [
                        savedAddress.line1,
                        savedAddress.line2 ? `, ${savedAddress.line2}` : "",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                        savedAddress.city,
                        ", ",
                        savedAddress.state,
                        " –",
                        " ",
                        savedAddress.pincode,
                        /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                        "+91 ",
                        savedAddress.phone
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/30 rounded-xl p-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-body text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "h-3 w-3" }),
                        " Payment"
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body font-semibold text-sm text-foreground", children: getPaymentLabel() }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-body text-xs text-muted-foreground mt-1", children: [
                        "Total: ",
                        formatINR(finalAmount),
                        paymentMethod === "cod" && " + ₹50 COD fee"
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex items-center gap-1 text-xs font-body text-accent", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { className: "h-3 w-3" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                          "Est. delivery: ",
                          estimatedDelivery
                        ] })
                      ] })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 text-sm font-body", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-foreground", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Subtotal" }),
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
                    paymentMethod === "cod" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-foreground", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "COD Fee" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: formatINR(50) })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-bold text-lg", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display", children: "Total Payable" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display", children: formatINR(
                        finalAmount + (paymentMethod === "cod" ? 50 : 0)
                      ) })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "button",
                      className: "w-full h-14 font-display font-bold text-base",
                      size: "lg",
                      onClick: handlePlaceOrder,
                      disabled: isPlacingOrder,
                      "data-ocid": "checkout.place_order_button",
                      children: isPlacingOrder ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 border-2 border-primary-foreground/40 border-t-primary-foreground rounded-full animate-spin" }),
                        "Placing Order..."
                      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                        "Place Order ·",
                        " ",
                        formatINR(
                          finalAmount + (paymentMethod === "cod" ? 50 : 0)
                        )
                      ] })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-body text-muted-foreground text-center", children: [
                    "By placing your order, you agree to our",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "underline cursor-pointer", children: "Terms of Service" }),
                    " ",
                    "and",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "underline cursor-pointer", children: "Privacy Policy" })
                  ] })
                ] })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "lg:col-span-1 hidden lg:block",
            "data-ocid": "checkout.order_summary",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              OrderSidebar,
              {
                items,
                totalAmount,
                deliveryFee,
                finalAmount
              }
            )
          }
        )
      ] })
    ] })
  ] });
}
export {
  CheckoutPage as default
};
