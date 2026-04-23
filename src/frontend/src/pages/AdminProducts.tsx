import { formatINR } from "@/components/PriceDisplay";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/useAuth";
import { PRODUCTS } from "@/hooks/useProducts";
import type { Product, ProductCategory } from "@/types";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Edit2, Package, Plus, Search, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";

// ─── Types ─────────────────────────────────────────────────────────
type StockStatus = "all" | "in_stock" | "low_stock" | "out_of_stock";

interface ProductFormData {
  name: string;
  description: string;
  category: ProductCategory;
  material: string;
  price: string;
  originalPrice: string;
  stockCount: string;
  lengthCm: string;
  widthCm: string;
  heightCm: string;
  weight: string;
  colors: string;
  careInstructions: string;
  warranty: string;
  imageUrl: string;
}

const CATEGORIES: ProductCategory[] = [
  "Sectionals",
  "Sofas",
  "Accent Chairs",
  "Ottomans",
  "Recliners",
  "Sofa Beds",
];

const EMPTY_FORM: ProductFormData = {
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
  imageUrl: "",
};

function stockStatus(p: Product): StockStatus {
  if (!p.inStock || p.stockCount === 0) return "out_of_stock";
  if (p.stockCount <= 5) return "low_stock";
  return "in_stock";
}

const STOCK_BADGE: Record<StockStatus, { label: string; className: string }> = {
  in_stock: {
    label: "In Stock",
    className: "bg-green-100 text-green-700 border-green-200",
  },
  low_stock: {
    label: "Low Stock",
    className: "bg-amber-100 text-amber-700 border-amber-200",
  },
  out_of_stock: {
    label: "Out of Stock",
    className: "bg-red-100 text-red-700 border-red-200",
  },
  all: { label: "All", className: "" },
};

// ─── Product Form ──────────────────────────────────────────────────
function ProductForm({
  form,
  onChange,
}: {
  form: ProductFormData;
  onChange: (f: ProductFormData) => void;
}) {
  const set = (key: keyof ProductFormData, val: string) =>
    onChange({ ...form, [key]: val });

  return (
    <div className="space-y-4 py-1 max-h-[65vh] overflow-y-auto pr-1">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="sm:col-span-2 space-y-1">
          <Label htmlFor="pf-name" className="text-xs">
            Product Name *
          </Label>
          <Input
            id="pf-name"
            placeholder="e.g. AURA Modular Sofa"
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            data-ocid="admin_products.form.name_input"
          />
        </div>
        <div className="sm:col-span-2 space-y-1">
          <Label htmlFor="pf-desc" className="text-xs">
            Description
          </Label>
          <Textarea
            id="pf-desc"
            placeholder="Describe the product…"
            value={form.description}
            onChange={(e) => set("description", e.target.value)}
            className="resize-none h-20 text-sm"
            data-ocid="admin_products.form.description_input"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="pf-category" className="text-xs">
            Category *
          </Label>
          <Select
            value={form.category}
            onValueChange={(v) => set("category", v as ProductCategory)}
          >
            <SelectTrigger
              id="pf-category"
              data-ocid="admin_products.form.category_select"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {CATEGORIES.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1">
          <Label htmlFor="pf-material" className="text-xs">
            Material
          </Label>
          <Input
            id="pf-material"
            placeholder="e.g. Premium Velvet"
            value={form.material}
            onChange={(e) => set("material", e.target.value)}
            data-ocid="admin_products.form.material_input"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="pf-price" className="text-xs">
            Price (₹) *
          </Label>
          <Input
            id="pf-price"
            type="number"
            placeholder="145000"
            value={form.price}
            onChange={(e) => set("price", e.target.value)}
            data-ocid="admin_products.form.price_input"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="pf-original" className="text-xs">
            Original Price (₹)
          </Label>
          <Input
            id="pf-original"
            type="number"
            placeholder="178000"
            value={form.originalPrice}
            onChange={(e) => set("originalPrice", e.target.value)}
            data-ocid="admin_products.form.original_price_input"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="pf-stock" className="text-xs">
            Stock Count *
          </Label>
          <Input
            id="pf-stock"
            type="number"
            placeholder="10"
            value={form.stockCount}
            onChange={(e) => set("stockCount", e.target.value)}
            data-ocid="admin_products.form.stock_input"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="pf-weight" className="text-xs">
            Weight (kg)
          </Label>
          <Input
            id="pf-weight"
            type="number"
            placeholder="45"
            value={form.weight}
            onChange={(e) => set("weight", e.target.value)}
            data-ocid="admin_products.form.weight_input"
          />
        </div>
        <div className="space-y-1">
          <Label className="text-xs">Dimensions L × W × H (cm)</Label>
          <div className="flex gap-2">
            <Input
              type="number"
              placeholder="335"
              value={form.lengthCm}
              onChange={(e) => set("lengthCm", e.target.value)}
              className="text-sm"
              data-ocid="admin_products.form.length_input"
            />
            <Input
              type="number"
              placeholder="170"
              value={form.widthCm}
              onChange={(e) => set("widthCm", e.target.value)}
              className="text-sm"
              data-ocid="admin_products.form.width_input"
            />
            <Input
              type="number"
              placeholder="85"
              value={form.heightCm}
              onChange={(e) => set("heightCm", e.target.value)}
              className="text-sm"
              data-ocid="admin_products.form.height_input"
            />
          </div>
        </div>
        <div className="space-y-1">
          <Label htmlFor="pf-colors" className="text-xs">
            Colors (comma-separated)
          </Label>
          <Input
            id="pf-colors"
            placeholder="Midnight Indigo, Ivory"
            value={form.colors}
            onChange={(e) => set("colors", e.target.value)}
            data-ocid="admin_products.form.colors_input"
          />
        </div>
        <div className="sm:col-span-2 space-y-1">
          <Label htmlFor="pf-image" className="text-xs">
            Image URL
          </Label>
          <Input
            id="pf-image"
            placeholder="https://…"
            value={form.imageUrl}
            onChange={(e) => set("imageUrl", e.target.value)}
            data-ocid="admin_products.form.image_input"
          />
        </div>
        <div className="sm:col-span-2 space-y-1">
          <Label htmlFor="pf-care" className="text-xs">
            Care Instructions
          </Label>
          <Input
            id="pf-care"
            placeholder="Dry clean only"
            value={form.careInstructions}
            onChange={(e) => set("careInstructions", e.target.value)}
            data-ocid="admin_products.form.care_input"
          />
        </div>
        <div className="sm:col-span-2 space-y-1">
          <Label htmlFor="pf-warranty" className="text-xs">
            Warranty
          </Label>
          <Input
            id="pf-warranty"
            placeholder="1 year manufacturer warranty"
            value={form.warranty}
            onChange={(e) => set("warranty", e.target.value)}
            data-ocid="admin_products.form.warranty_input"
          />
        </div>
      </div>
    </div>
  );
}

// ─── Edit Modal ────────────────────────────────────────────────────
function EditProductModal({
  product,
  onSave,
}: {
  product: Product;
  onSave: (updated: Product) => void;
}) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<ProductFormData>({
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
    imageUrl: product.images[0] ?? "",
  });

  const handleSave = () => {
    const updated: Product = {
      ...product,
      name: form.name,
      description: form.description,
      category: form.category,
      material: form.material,
      price: Number(form.price) || product.price,
      originalPrice: form.originalPrice
        ? Number(form.originalPrice)
        : undefined,
      stockCount: Number(form.stockCount) || product.stockCount,
      inStock: Number(form.stockCount) > 0,
      dimensions: {
        length: Number(form.lengthCm) || product.dimensions.length,
        width: Number(form.widthCm) || product.dimensions.width,
        height: Number(form.heightCm) || product.dimensions.height,
      },
      colors: form.colors
        .split(",")
        .map((c) => c.trim())
        .filter(Boolean),
      images: form.imageUrl
        ? [form.imageUrl, ...product.images.slice(1)]
        : product.images,
    };
    onSave(updated);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          aria-label="Edit product"
          data-ocid="admin_products.edit_button"
        >
          <Edit2 className="h-3.5 w-3.5" />
        </Button>
      </DialogTrigger>
      <DialogContent
        className="max-w-lg"
        data-ocid="admin_products.edit_dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display">Edit Product</DialogTitle>
        </DialogHeader>
        <ProductForm form={form} onChange={setForm} />
        <DialogFooter className="mt-2">
          <Button
            variant="outline"
            onClick={() => setOpen(false)}
            data-ocid="admin_products.edit_cancel_button"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            data-ocid="admin_products.edit_save_button"
          >
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────
export default function AdminProductsPage() {
  const { isAuthenticated, isAdmin, isInitializing } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isInitializing && isAuthenticated && !isAdmin) {
      navigate({ to: "/" });
    }
  }, [isAdmin, isAuthenticated, isInitializing, navigate]);

  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [search, setSearch] = useState("");
  const [stockFilter, setStockFilter] = useState<StockStatus>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [addForm, setAddForm] = useState<ProductFormData>(EMPTY_FORM);
  const [addOpen, setAddOpen] = useState(false);
  const [bulkStockEdit, setBulkStockEdit] = useState<Record<string, string>>(
    {},
  );

  const filtered = products.filter((p) => {
    const matchSearch =
      !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase());
    const matchStock = stockFilter === "all" || stockStatus(p) === stockFilter;
    const matchCat = categoryFilter === "all" || p.category === categoryFilter;
    return matchSearch && matchStock && matchCat;
  });

  const handleDelete = (id: string) =>
    setProducts((prev) => prev.filter((p) => p.id !== id));

  const handleEdit = (updated: Product) =>
    setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));

  const handleAddProduct = () => {
    if (!addForm.name || !addForm.price || !addForm.stockCount) return;
    const newProduct: Product = {
      id: `p${Date.now()}`,
      name: addForm.name,
      description: addForm.description,
      category: addForm.category,
      material: addForm.material,
      price: Number(addForm.price),
      originalPrice: addForm.originalPrice
        ? Number(addForm.originalPrice)
        : undefined,
      stockCount: Number(addForm.stockCount),
      inStock: Number(addForm.stockCount) > 0,
      dimensions: {
        length: Number(addForm.lengthCm) || 200,
        width: Number(addForm.widthCm) || 90,
        height: Number(addForm.heightCm) || 80,
      },
      colors: addForm.colors
        .split(",")
        .map((c) => c.trim())
        .filter(Boolean),
      images: addForm.imageUrl
        ? [addForm.imageUrl]
        : ["/assets/images/placeholder.svg"],
      tags: [],
      featured: false,
      rating: 0,
      reviewCount: 0,
      sku: `NL-${Date.now()}`,
    };
    setProducts((prev) => [newProduct, ...prev]);
    setAddForm(EMPTY_FORM);
    setAddOpen(false);
  };

  const handleBulkStockChange = (id: string, val: string) =>
    setBulkStockEdit((prev) => ({ ...prev, [id]: val }));

  const applyBulkStock = () => {
    setProducts((prev) =>
      prev.map((p) => {
        const val = bulkStockEdit[p.id];
        if (val === undefined || val === "") return p;
        const count = Number(val);
        return { ...p, stockCount: count, inStock: count > 0 };
      }),
    );
    setBulkStockEdit({});
  };

  const hasBulkChanges = Object.values(bulkStockEdit).some((v) => v !== "");

  if (!isAuthenticated) {
    return (
      <div
        className="min-h-[60vh] flex items-center justify-center"
        data-ocid="admin_products.auth_wall"
      >
        <p className="text-muted-foreground font-body">
          Please sign in to access product management.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background" data-ocid="admin_products.page">
      {/* Header */}
      <div className="bg-card border-b px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto">
          <Link
            to="/admin"
            className="inline-flex items-center gap-1 text-xs font-body text-muted-foreground hover:text-foreground mb-2 transition-colors"
            data-ocid="admin_products.back_link"
          >
            <ArrowLeft className="h-3 w-3" /> Dashboard
          </Link>
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-xl sm:text-2xl font-bold text-foreground">
                Product Management
              </h1>
              <p className="text-muted-foreground text-xs font-body mt-0.5">
                {filtered.length} of {products.length} products
              </p>
            </div>
            <Dialog open={addOpen} onOpenChange={setAddOpen}>
              <DialogTrigger asChild>
                <Button
                  className="gap-1.5 shrink-0"
                  data-ocid="admin_products.add_button"
                >
                  <Plus className="h-4 w-4" />
                  <span className="hidden sm:inline">Add Product</span>
                  <span className="sm:hidden">Add</span>
                </Button>
              </DialogTrigger>
              <DialogContent
                className="max-w-lg"
                data-ocid="admin_products.add_dialog"
              >
                <DialogHeader>
                  <DialogTitle className="font-display">
                    Add New Product
                  </DialogTitle>
                </DialogHeader>
                <ProductForm form={addForm} onChange={setAddForm} />
                <DialogFooter className="mt-2">
                  <Button
                    variant="outline"
                    onClick={() => setAddOpen(false)}
                    data-ocid="admin_products.add_cancel_button"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleAddProduct}
                    disabled={!addForm.name || !addForm.price}
                    data-ocid="admin_products.add_submit_button"
                  >
                    Add Product
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-5">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by name or SKU…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
              data-ocid="admin_products.search_input"
            />
          </div>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger
              className="w-full sm:w-44"
              data-ocid="admin_products.category_filter"
            >
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {CATEGORIES.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Stock status tabs */}
        <Tabs
          value={stockFilter}
          onValueChange={(v) => setStockFilter(v as StockStatus)}
        >
          <TabsList
            className="w-full sm:w-auto"
            data-ocid="admin_products.stock_filter_tabs"
          >
            <TabsTrigger value="all" data-ocid="admin_products.filter_all_tab">
              All
            </TabsTrigger>
            <TabsTrigger
              value="in_stock"
              data-ocid="admin_products.filter_in_stock_tab"
            >
              In Stock
            </TabsTrigger>
            <TabsTrigger
              value="low_stock"
              data-ocid="admin_products.filter_low_stock_tab"
            >
              Low Stock
            </TabsTrigger>
            <TabsTrigger
              value="out_of_stock"
              data-ocid="admin_products.filter_out_of_stock_tab"
            >
              Out of Stock
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Bulk stock apply */}
        {hasBulkChanges && (
          <div className="flex items-center gap-3 bg-primary/5 border border-primary/20 rounded-lg px-4 py-2.5">
            <p className="text-sm text-foreground font-body flex-1">
              You have unsaved stock changes.
            </p>
            <Button
              size="sm"
              onClick={applyBulkStock}
              data-ocid="admin_products.bulk_stock_apply_button"
            >
              Apply Changes
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setBulkStockEdit({})}
              data-ocid="admin_products.bulk_stock_cancel_button"
            >
              Cancel
            </Button>
          </div>
        )}

        {/* Products table */}
        <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
          {filtered.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-16 text-center"
              data-ocid="admin_products.empty_state"
            >
              <Package className="w-10 h-10 text-muted-foreground mb-3" />
              <p className="font-display font-semibold text-foreground">
                No products found
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Try adjusting your filters or search query.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">
                      Product
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground hidden md:table-cell">
                      Category
                    </th>
                    <th className="text-right px-4 py-3 text-xs font-medium text-muted-foreground">
                      Price
                    </th>
                    <th className="text-center px-4 py-3 text-xs font-medium text-muted-foreground hidden sm:table-cell">
                      Stock
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground hidden sm:table-cell">
                      Status
                    </th>
                    <th className="text-right px-4 py-3 text-xs font-medium text-muted-foreground pr-5">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((product, idx) => {
                    const status = stockStatus(product);
                    const badge = STOCK_BADGE[status];
                    const bulkVal = bulkStockEdit[product.id] ?? "";
                    return (
                      <tr
                        key={product.id}
                        className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors"
                        data-ocid={`admin_products.row.${idx + 1}`}
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-muted overflow-hidden shrink-0">
                              <img
                                src={
                                  product.images[0] ??
                                  "/assets/images/placeholder.svg"
                                }
                                alt={product.name}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  (e.target as HTMLImageElement).src =
                                    "/assets/images/placeholder.svg";
                                }}
                              />
                            </div>
                            <div className="min-w-0">
                              <p className="font-semibold text-foreground line-clamp-1 text-sm">
                                {product.name}
                              </p>
                              <p className="text-xs text-muted-foreground font-mono truncate">
                                {product.sku}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-muted-foreground text-xs hidden md:table-cell">
                          {product.category}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <p className="font-bold text-foreground text-sm">
                            {formatINR(product.price)}
                          </p>
                          {product.originalPrice &&
                            product.originalPrice > product.price && (
                              <p className="text-xs text-muted-foreground line-through">
                                {formatINR(product.originalPrice)}
                              </p>
                            )}
                        </td>
                        <td className="px-4 py-3 text-center hidden sm:table-cell">
                          <Input
                            type="number"
                            className="w-16 h-7 text-xs text-center mx-auto"
                            value={
                              bulkVal !== ""
                                ? bulkVal
                                : String(product.stockCount)
                            }
                            onChange={(e) =>
                              handleBulkStockChange(product.id, e.target.value)
                            }
                            data-ocid={`admin_products.stock_input.${idx + 1}`}
                          />
                        </td>
                        <td className="px-4 py-3 hidden sm:table-cell">
                          <Badge
                            variant="outline"
                            className={`text-xs ${badge.className}`}
                          >
                            {badge.label}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 pr-5">
                          <div className="flex items-center gap-1 justify-end">
                            <EditProductModal
                              product={product}
                              onSave={handleEdit}
                            />
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8 hover:text-destructive hover:bg-destructive/10"
                                  aria-label="Delete product"
                                  data-ocid={`admin_products.delete_button.${idx + 1}`}
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent data-ocid="admin_products.delete_dialog">
                                <AlertDialogHeader>
                                  <AlertDialogTitle className="font-display">
                                    Delete Product?
                                  </AlertDialogTitle>
                                  <AlertDialogDescription className="font-body">
                                    Are you sure you want to permanently delete{" "}
                                    <strong>{product.name}</strong>? This action
                                    cannot be undone.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel data-ocid="admin_products.delete_cancel_button">
                                    Cancel
                                  </AlertDialogCancel>
                                  <AlertDialogAction
                                    onClick={() => handleDelete(product.id)}
                                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                    data-ocid="admin_products.delete_confirm_button"
                                  >
                                    Delete Product
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
