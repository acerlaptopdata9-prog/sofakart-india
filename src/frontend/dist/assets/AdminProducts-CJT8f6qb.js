import { j as jsxRuntimeExports, R as Root, r as reactExports, T as Trigger, u as useComposedRefs, W as WarningProvider, C as Content, e as composeEventHandlers, D as Title, E as Description, F as Close, G as createDialogScope, I as Portal, O as Overlay, J as createSlottable, d as createContextScope, h as cn, K as buttonVariants, x as useAuth, A as useNavigate, L as Link, B as Button, S as Search, P as Package, l as Badge } from "./index-CIMw5PEL.js";
import { f as formatINR } from "./PriceDisplay-KdjhdD9U.js";
import { D as Dialog, g as DialogTrigger, d as DialogContent, e as DialogHeader, f as DialogTitle, h as DialogFooter, T as Tabs, a as TabsList, b as TabsTrigger } from "./tabs-DPr-IbB2.js";
import { I as Input } from "./input-RG8-X8Gn.js";
import { L as Label } from "./index-4ZIdFjv3.js";
import { S as Select, b as SelectTrigger, d as SelectValue, e as SelectContent, f as SelectItem } from "./index-CVGoeDXr.js";
import { T as Textarea } from "./textarea-Dj_DULGK.js";
import { P as PRODUCTS } from "./useProducts-Dhx4fC6c.js";
import { A as ArrowLeft } from "./arrow-left-CtFEplYi.js";
import { P as Plus } from "./plus-CiJUqzMt.js";
import { T as Trash2, P as Pen } from "./trash-2-BsHWZZ1d.js";
import "./check-Ij9chX_0.js";
var ROOT_NAME = "AlertDialog";
var [createAlertDialogContext] = createContextScope(ROOT_NAME, [
  createDialogScope
]);
var useDialogScope = createDialogScope();
var AlertDialog$1 = (props) => {
  const { __scopeAlertDialog, ...alertDialogProps } = props;
  const dialogScope = useDialogScope(__scopeAlertDialog);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root, { ...dialogScope, ...alertDialogProps, modal: true });
};
AlertDialog$1.displayName = ROOT_NAME;
var TRIGGER_NAME = "AlertDialogTrigger";
var AlertDialogTrigger$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, ...triggerProps } = props;
    const dialogScope = useDialogScope(__scopeAlertDialog);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Trigger, { ...dialogScope, ...triggerProps, ref: forwardedRef });
  }
);
AlertDialogTrigger$1.displayName = TRIGGER_NAME;
var PORTAL_NAME = "AlertDialogPortal";
var AlertDialogPortal$1 = (props) => {
  const { __scopeAlertDialog, ...portalProps } = props;
  const dialogScope = useDialogScope(__scopeAlertDialog);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Portal, { ...dialogScope, ...portalProps });
};
AlertDialogPortal$1.displayName = PORTAL_NAME;
var OVERLAY_NAME = "AlertDialogOverlay";
var AlertDialogOverlay$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, ...overlayProps } = props;
    const dialogScope = useDialogScope(__scopeAlertDialog);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Overlay, { ...dialogScope, ...overlayProps, ref: forwardedRef });
  }
);
AlertDialogOverlay$1.displayName = OVERLAY_NAME;
var CONTENT_NAME = "AlertDialogContent";
var [AlertDialogContentProvider, useAlertDialogContentContext] = createAlertDialogContext(CONTENT_NAME);
var Slottable = createSlottable("AlertDialogContent");
var AlertDialogContent$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, children, ...contentProps } = props;
    const dialogScope = useDialogScope(__scopeAlertDialog);
    const contentRef = reactExports.useRef(null);
    const composedRefs = useComposedRefs(forwardedRef, contentRef);
    const cancelRef = reactExports.useRef(null);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      WarningProvider,
      {
        contentName: CONTENT_NAME,
        titleName: TITLE_NAME,
        docsSlug: "alert-dialog",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogContentProvider, { scope: __scopeAlertDialog, cancelRef, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Content,
          {
            role: "alertdialog",
            ...dialogScope,
            ...contentProps,
            ref: composedRefs,
            onOpenAutoFocus: composeEventHandlers(contentProps.onOpenAutoFocus, (event) => {
              var _a;
              event.preventDefault();
              (_a = cancelRef.current) == null ? void 0 : _a.focus({ preventScroll: true });
            }),
            onPointerDownOutside: (event) => event.preventDefault(),
            onInteractOutside: (event) => event.preventDefault(),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Slottable, { children }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(DescriptionWarning, { contentRef })
            ]
          }
        ) })
      }
    );
  }
);
AlertDialogContent$1.displayName = CONTENT_NAME;
var TITLE_NAME = "AlertDialogTitle";
var AlertDialogTitle$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, ...titleProps } = props;
    const dialogScope = useDialogScope(__scopeAlertDialog);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Title, { ...dialogScope, ...titleProps, ref: forwardedRef });
  }
);
AlertDialogTitle$1.displayName = TITLE_NAME;
var DESCRIPTION_NAME = "AlertDialogDescription";
var AlertDialogDescription$1 = reactExports.forwardRef((props, forwardedRef) => {
  const { __scopeAlertDialog, ...descriptionProps } = props;
  const dialogScope = useDialogScope(__scopeAlertDialog);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Description, { ...dialogScope, ...descriptionProps, ref: forwardedRef });
});
AlertDialogDescription$1.displayName = DESCRIPTION_NAME;
var ACTION_NAME = "AlertDialogAction";
var AlertDialogAction$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, ...actionProps } = props;
    const dialogScope = useDialogScope(__scopeAlertDialog);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Close, { ...dialogScope, ...actionProps, ref: forwardedRef });
  }
);
AlertDialogAction$1.displayName = ACTION_NAME;
var CANCEL_NAME = "AlertDialogCancel";
var AlertDialogCancel$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, ...cancelProps } = props;
    const { cancelRef } = useAlertDialogContentContext(CANCEL_NAME, __scopeAlertDialog);
    const dialogScope = useDialogScope(__scopeAlertDialog);
    const ref = useComposedRefs(forwardedRef, cancelRef);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Close, { ...dialogScope, ...cancelProps, ref });
  }
);
AlertDialogCancel$1.displayName = CANCEL_NAME;
var DescriptionWarning = ({ contentRef }) => {
  const MESSAGE = `\`${CONTENT_NAME}\` requires a description for the component to be accessible for screen reader users.

You can add a description to the \`${CONTENT_NAME}\` by passing a \`${DESCRIPTION_NAME}\` component as a child, which also benefits sighted users by adding visible context to the dialog.

Alternatively, you can use your own component as a description by assigning it an \`id\` and passing the same value to the \`aria-describedby\` prop in \`${CONTENT_NAME}\`. If the description is confusing or duplicative for sighted users, you can use the \`@radix-ui/react-visually-hidden\` primitive as a wrapper around your description component.

For more information, see https://radix-ui.com/primitives/docs/components/alert-dialog`;
  reactExports.useEffect(() => {
    var _a;
    const hasDescription = document.getElementById(
      (_a = contentRef.current) == null ? void 0 : _a.getAttribute("aria-describedby")
    );
    if (!hasDescription) console.warn(MESSAGE);
  }, [MESSAGE, contentRef]);
  return null;
};
var Root2 = AlertDialog$1;
var Trigger2 = AlertDialogTrigger$1;
var Portal2 = AlertDialogPortal$1;
var Overlay2 = AlertDialogOverlay$1;
var Content2 = AlertDialogContent$1;
var Action = AlertDialogAction$1;
var Cancel = AlertDialogCancel$1;
var Title2 = AlertDialogTitle$1;
var Description2 = AlertDialogDescription$1;
function AlertDialog({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root2, { "data-slot": "alert-dialog", ...props });
}
function AlertDialogTrigger({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Trigger2, { "data-slot": "alert-dialog-trigger", ...props });
}
function AlertDialogPortal({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Portal2, { "data-slot": "alert-dialog-portal", ...props });
}
function AlertDialogOverlay({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Overlay2,
    {
      "data-slot": "alert-dialog-overlay",
      className: cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        className
      ),
      ...props
    }
  );
}
function AlertDialogContent({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogPortal, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogOverlay, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Content2,
      {
        "data-slot": "alert-dialog-content",
        className: cn(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg",
          className
        ),
        ...props
      }
    )
  ] });
}
function AlertDialogHeader({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "alert-dialog-header",
      className: cn("flex flex-col gap-2 text-center sm:text-left", className),
      ...props
    }
  );
}
function AlertDialogFooter({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "alert-dialog-footer",
      className: cn(
        "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        className
      ),
      ...props
    }
  );
}
function AlertDialogTitle({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Title2,
    {
      "data-slot": "alert-dialog-title",
      className: cn("text-lg font-semibold", className),
      ...props
    }
  );
}
function AlertDialogDescription({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Description2,
    {
      "data-slot": "alert-dialog-description",
      className: cn("text-muted-foreground text-sm", className),
      ...props
    }
  );
}
function AlertDialogAction({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Action,
    {
      className: cn(buttonVariants(), className),
      ...props
    }
  );
}
function AlertDialogCancel({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Cancel,
    {
      className: cn(buttonVariants({ variant: "outline" }), className),
      ...props
    }
  );
}
const CATEGORIES = [
  "Sectionals",
  "Sofas",
  "Accent Chairs",
  "Ottomans",
  "Recliners",
  "Sofa Beds"
];
const EMPTY_FORM = {
  name: "",
  description: "",
  category: "Sofas",
  material: "",
  price: "",
  originalPrice: "",
  stockCount: "",
  lengthCm: "",
  widthCm: "",
  heightCm: "",
  weight: "",
  colors: "",
  careInstructions: "",
  warranty: "1 year manufacturer warranty",
  imageUrl: ""
};
function stockStatus(p) {
  if (!p.inStock || p.stockCount === 0) return "out_of_stock";
  if (p.stockCount <= 5) return "low_stock";
  return "in_stock";
}
const STOCK_BADGE = {
  in_stock: {
    label: "In Stock",
    className: "bg-green-100 text-green-700 border-green-200"
  },
  low_stock: {
    label: "Low Stock",
    className: "bg-amber-100 text-amber-700 border-amber-200"
  },
  out_of_stock: {
    label: "Out of Stock",
    className: "bg-red-100 text-red-700 border-red-200"
  },
  all: { label: "All", className: "" }
};
function ProductForm({
  form,
  onChange
}) {
  const set = (key, val) => onChange({ ...form, [key]: val });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4 py-1 max-h-[65vh] overflow-y-auto pr-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sm:col-span-2 space-y-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pf-name", className: "text-xs", children: "Product Name *" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "pf-name",
          placeholder: "e.g. AURA Modular Sofa",
          value: form.name,
          onChange: (e) => set("name", e.target.value),
          "data-ocid": "admin_products.form.name_input"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sm:col-span-2 space-y-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pf-desc", className: "text-xs", children: "Description" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Textarea,
        {
          id: "pf-desc",
          placeholder: "Describe the product…",
          value: form.description,
          onChange: (e) => set("description", e.target.value),
          className: "resize-none h-20 text-sm",
          "data-ocid": "admin_products.form.description_input"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pf-category", className: "text-xs", children: "Category *" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Select,
        {
          value: form.category,
          onValueChange: (v) => set("category", v),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SelectTrigger,
              {
                id: "pf-category",
                "data-ocid": "admin_products.form.category_select",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c, children: c }, c)) })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pf-material", className: "text-xs", children: "Material" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "pf-material",
          placeholder: "e.g. Premium Velvet",
          value: form.material,
          onChange: (e) => set("material", e.target.value),
          "data-ocid": "admin_products.form.material_input"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pf-price", className: "text-xs", children: "Price (₹) *" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "pf-price",
          type: "number",
          placeholder: "145000",
          value: form.price,
          onChange: (e) => set("price", e.target.value),
          "data-ocid": "admin_products.form.price_input"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pf-original", className: "text-xs", children: "Original Price (₹)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "pf-original",
          type: "number",
          placeholder: "178000",
          value: form.originalPrice,
          onChange: (e) => set("originalPrice", e.target.value),
          "data-ocid": "admin_products.form.original_price_input"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pf-stock", className: "text-xs", children: "Stock Count *" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "pf-stock",
          type: "number",
          placeholder: "10",
          value: form.stockCount,
          onChange: (e) => set("stockCount", e.target.value),
          "data-ocid": "admin_products.form.stock_input"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pf-weight", className: "text-xs", children: "Weight (kg)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "pf-weight",
          type: "number",
          placeholder: "45",
          value: form.weight,
          onChange: (e) => set("weight", e.target.value),
          "data-ocid": "admin_products.form.weight_input"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Dimensions L × W × H (cm)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            type: "number",
            placeholder: "335",
            value: form.lengthCm,
            onChange: (e) => set("lengthCm", e.target.value),
            className: "text-sm",
            "data-ocid": "admin_products.form.length_input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            type: "number",
            placeholder: "170",
            value: form.widthCm,
            onChange: (e) => set("widthCm", e.target.value),
            className: "text-sm",
            "data-ocid": "admin_products.form.width_input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            type: "number",
            placeholder: "85",
            value: form.heightCm,
            onChange: (e) => set("heightCm", e.target.value),
            className: "text-sm",
            "data-ocid": "admin_products.form.height_input"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pf-colors", className: "text-xs", children: "Colors (comma-separated)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "pf-colors",
          placeholder: "Midnight Indigo, Ivory",
          value: form.colors,
          onChange: (e) => set("colors", e.target.value),
          "data-ocid": "admin_products.form.colors_input"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sm:col-span-2 space-y-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pf-image", className: "text-xs", children: "Image URL" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "pf-image",
          placeholder: "https://…",
          value: form.imageUrl,
          onChange: (e) => set("imageUrl", e.target.value),
          "data-ocid": "admin_products.form.image_input"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sm:col-span-2 space-y-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pf-care", className: "text-xs", children: "Care Instructions" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "pf-care",
          placeholder: "Dry clean only",
          value: form.careInstructions,
          onChange: (e) => set("careInstructions", e.target.value),
          "data-ocid": "admin_products.form.care_input"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sm:col-span-2 space-y-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pf-warranty", className: "text-xs", children: "Warranty" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "pf-warranty",
          placeholder: "1 year manufacturer warranty",
          value: form.warranty,
          onChange: (e) => set("warranty", e.target.value),
          "data-ocid": "admin_products.form.warranty_input"
        }
      )
    ] })
  ] }) });
}
function EditProductModal({
  product,
  onSave
}) {
  const [open, setOpen] = reactExports.useState(false);
  const [form, setForm] = reactExports.useState({
    name: product.name,
    description: product.description,
    category: product.category,
    material: product.material,
    price: String(product.price),
    originalPrice: String(product.originalPrice ?? ""),
    stockCount: String(product.stockCount),
    lengthCm: String(product.dimensions.length),
    widthCm: String(product.dimensions.width),
    heightCm: String(product.dimensions.height),
    weight: "",
    colors: product.colors.join(", "),
    careInstructions: "",
    warranty: "",
    imageUrl: product.images[0] ?? ""
  });
  const handleSave = () => {
    const updated = {
      ...product,
      name: form.name,
      description: form.description,
      category: form.category,
      material: form.material,
      price: Number(form.price) || product.price,
      originalPrice: form.originalPrice ? Number(form.originalPrice) : void 0,
      stockCount: Number(form.stockCount) || product.stockCount,
      inStock: Number(form.stockCount) > 0,
      dimensions: {
        length: Number(form.lengthCm) || product.dimensions.length,
        width: Number(form.widthCm) || product.dimensions.width,
        height: Number(form.heightCm) || product.dimensions.height
      },
      colors: form.colors.split(",").map((c) => c.trim()).filter(Boolean),
      images: form.imageUrl ? [form.imageUrl, ...product.images.slice(1)] : product.images
    };
    onSave(updated);
    setOpen(false);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Dialog, { open, onOpenChange: setOpen, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        variant: "ghost",
        size: "icon",
        className: "h-8 w-8",
        "aria-label": "Edit product",
        "data-ocid": "admin_products.edit_button",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "h-3.5 w-3.5" })
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      DialogContent,
      {
        className: "max-w-lg",
        "data-ocid": "admin_products.edit_dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "Edit Product" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ProductForm, { form, onChange: setForm }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "mt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                onClick: () => setOpen(false),
                "data-ocid": "admin_products.edit_cancel_button",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                onClick: handleSave,
                "data-ocid": "admin_products.edit_save_button",
                children: "Save Changes"
              }
            )
          ] })
        ]
      }
    )
  ] });
}
function AdminProductsPage() {
  const { isAuthenticated, isAdmin, isInitializing } = useAuth();
  const navigate = useNavigate();
  reactExports.useEffect(() => {
    if (!isInitializing && isAuthenticated && !isAdmin) {
      navigate({ to: "/" });
    }
  }, [isAdmin, isAuthenticated, isInitializing, navigate]);
  const [products, setProducts] = reactExports.useState(PRODUCTS);
  const [search, setSearch] = reactExports.useState("");
  const [stockFilter, setStockFilter] = reactExports.useState("all");
  const [categoryFilter, setCategoryFilter] = reactExports.useState("all");
  const [addForm, setAddForm] = reactExports.useState(EMPTY_FORM);
  const [addOpen, setAddOpen] = reactExports.useState(false);
  const [bulkStockEdit, setBulkStockEdit] = reactExports.useState(
    {}
  );
  const filtered = products.filter((p) => {
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase());
    const matchStock = stockFilter === "all" || stockStatus(p) === stockFilter;
    const matchCat = categoryFilter === "all" || p.category === categoryFilter;
    return matchSearch && matchStock && matchCat;
  });
  const handleDelete = (id) => setProducts((prev) => prev.filter((p) => p.id !== id));
  const handleEdit = (updated) => setProducts((prev) => prev.map((p) => p.id === updated.id ? updated : p));
  const handleAddProduct = () => {
    if (!addForm.name || !addForm.price || !addForm.stockCount) return;
    const newProduct = {
      id: `p${Date.now()}`,
      name: addForm.name,
      description: addForm.description,
      category: addForm.category,
      material: addForm.material,
      price: Number(addForm.price),
      originalPrice: addForm.originalPrice ? Number(addForm.originalPrice) : void 0,
      stockCount: Number(addForm.stockCount),
      inStock: Number(addForm.stockCount) > 0,
      dimensions: {
        length: Number(addForm.lengthCm) || 200,
        width: Number(addForm.widthCm) || 90,
        height: Number(addForm.heightCm) || 80
      },
      colors: addForm.colors.split(",").map((c) => c.trim()).filter(Boolean),
      images: addForm.imageUrl ? [addForm.imageUrl] : ["/assets/images/placeholder.svg"],
      tags: [],
      featured: false,
      rating: 0,
      reviewCount: 0,
      sku: `NL-${Date.now()}`
    };
    setProducts((prev) => [newProduct, ...prev]);
    setAddForm(EMPTY_FORM);
    setAddOpen(false);
  };
  const handleBulkStockChange = (id, val) => setBulkStockEdit((prev) => ({ ...prev, [id]: val }));
  const applyBulkStock = () => {
    setProducts(
      (prev) => prev.map((p) => {
        const val = bulkStockEdit[p.id];
        if (val === void 0 || val === "") return p;
        const count = Number(val);
        return { ...p, stockCount: count, inStock: count > 0 };
      })
    );
    setBulkStockEdit({});
  };
  const hasBulkChanges = Object.values(bulkStockEdit).some((v) => v !== "");
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "min-h-[60vh] flex items-center justify-center",
        "data-ocid": "admin_products.auth_wall",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body", children: "Please sign in to access product management." })
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", "data-ocid": "admin_products.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b px-4 sm:px-6 lg:px-8 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/admin",
          className: "inline-flex items-center gap-1 text-xs font-body text-muted-foreground hover:text-foreground mb-2 transition-colors",
          "data-ocid": "admin_products.back_link",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-3 w-3" }),
            " Dashboard"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl sm:text-2xl font-bold text-foreground", children: "Product Management" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-xs font-body mt-0.5", children: [
            filtered.length,
            " of ",
            products.length,
            " products"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Dialog, { open: addOpen, onOpenChange: setAddOpen, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              className: "gap-1.5 shrink-0",
              "data-ocid": "admin_products.add_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Add Product" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sm:hidden", children: "Add" })
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            DialogContent,
            {
              className: "max-w-lg",
              "data-ocid": "admin_products.add_dialog",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "Add New Product" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ProductForm, { form: addForm, onChange: setAddForm }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "mt-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "outline",
                      onClick: () => setAddOpen(false),
                      "data-ocid": "admin_products.add_cancel_button",
                      children: "Cancel"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      onClick: handleAddProduct,
                      disabled: !addForm.name || !addForm.price,
                      "data-ocid": "admin_products.add_submit_button",
                      children: "Add Product"
                    }
                  )
                ] })
              ]
            }
          )
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              placeholder: "Search by name or SKU…",
              value: search,
              onChange: (e) => setSearch(e.target.value),
              className: "pl-9",
              "data-ocid": "admin_products.search_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: categoryFilter, onValueChange: setCategoryFilter, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SelectTrigger,
            {
              className: "w-full sm:w-44",
              "data-ocid": "admin_products.category_filter",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "All Categories" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All Categories" }),
            CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c, children: c }, c))
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Tabs,
        {
          value: stockFilter,
          onValueChange: (v) => setStockFilter(v),
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            TabsList,
            {
              className: "w-full sm:w-auto",
              "data-ocid": "admin_products.stock_filter_tabs",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "all", "data-ocid": "admin_products.filter_all_tab", children: "All" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  TabsTrigger,
                  {
                    value: "in_stock",
                    "data-ocid": "admin_products.filter_in_stock_tab",
                    children: "In Stock"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  TabsTrigger,
                  {
                    value: "low_stock",
                    "data-ocid": "admin_products.filter_low_stock_tab",
                    children: "Low Stock"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  TabsTrigger,
                  {
                    value: "out_of_stock",
                    "data-ocid": "admin_products.filter_out_of_stock_tab",
                    children: "Out of Stock"
                  }
                )
              ]
            }
          )
        }
      ),
      hasBulkChanges && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 bg-primary/5 border border-primary/20 rounded-lg px-4 py-2.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground font-body flex-1", children: "You have unsaved stock changes." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            size: "sm",
            onClick: applyBulkStock,
            "data-ocid": "admin_products.bulk_stock_apply_button",
            children: "Apply Changes"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            size: "sm",
            variant: "ghost",
            onClick: () => setBulkStockEdit({}),
            "data-ocid": "admin_products.bulk_stock_cancel_button",
            children: "Cancel"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card rounded-xl border border-border shadow-sm overflow-hidden", children: filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center justify-center py-16 text-center",
          "data-ocid": "admin_products.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-10 h-10 text-muted-foreground mb-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: "No products found" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Try adjusting your filters or search query." })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/30", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs font-medium text-muted-foreground", children: "Product" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs font-medium text-muted-foreground hidden md:table-cell", children: "Category" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 text-xs font-medium text-muted-foreground", children: "Price" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center px-4 py-3 text-xs font-medium text-muted-foreground hidden sm:table-cell", children: "Stock" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs font-medium text-muted-foreground hidden sm:table-cell", children: "Status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 text-xs font-medium text-muted-foreground pr-5", children: "Actions" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: filtered.map((product, idx) => {
          const status = stockStatus(product);
          const badge = STOCK_BADGE[status];
          const bulkVal = bulkStockEdit[product.id] ?? "";
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              className: "border-b border-border last:border-0 hover:bg-muted/20 transition-colors",
              "data-ocid": `admin_products.row.${idx + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-muted overflow-hidden shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: product.images[0] ?? "/assets/images/placeholder.svg",
                      alt: product.name,
                      className: "w-full h-full object-cover",
                      onError: (e) => {
                        e.target.src = "/assets/images/placeholder.svg";
                      }
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground line-clamp-1 text-sm", children: product.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-mono truncate", children: product.sku })
                  ] })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground text-xs hidden md:table-cell", children: product.category }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-right", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground text-sm", children: formatINR(product.price) }),
                  product.originalPrice && product.originalPrice > product.price && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-through", children: formatINR(product.originalPrice) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-center hidden sm:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    type: "number",
                    className: "w-16 h-7 text-xs text-center mx-auto",
                    value: bulkVal !== "" ? bulkVal : String(product.stockCount),
                    onChange: (e) => handleBulkStockChange(product.id, e.target.value),
                    "data-ocid": `admin_products.stock_input.${idx + 1}`
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 hidden sm:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: `text-xs ${badge.className}`,
                    children: badge.label
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 pr-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 justify-end", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    EditProductModal,
                    {
                      product,
                      onSave: handleEdit
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialog, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        type: "button",
                        variant: "ghost",
                        size: "icon",
                        className: "h-8 w-8 hover:text-destructive hover:bg-destructive/10",
                        "aria-label": "Delete product",
                        "data-ocid": `admin_products.delete_button.${idx + 1}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "admin_products.delete_dialog", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { className: "font-display", children: "Delete Product?" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogDescription, { className: "font-body", children: [
                          "Are you sure you want to permanently delete",
                          " ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: product.name }),
                          "? This action cannot be undone."
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { "data-ocid": "admin_products.delete_cancel_button", children: "Cancel" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          AlertDialogAction,
                          {
                            onClick: () => handleDelete(product.id),
                            className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                            "data-ocid": "admin_products.delete_confirm_button",
                            children: "Delete Product"
                          }
                        )
                      ] })
                    ] })
                  ] })
                ] }) })
              ]
            },
            product.id
          );
        }) })
      ] }) }) })
    ] })
  ] });
}
export {
  AdminProductsPage as default
};
