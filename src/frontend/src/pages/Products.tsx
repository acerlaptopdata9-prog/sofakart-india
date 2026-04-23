import EmptyState from "@/components/EmptyState";
import { ProductGridSkeleton } from "@/components/LoadingSpinner";
import ProductCard from "@/components/ProductCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useProducts } from "@/hooks/useProducts";
import type { ProductCategory, ProductFilters } from "@/types";
import {
  Grid2X2,
  LayoutList,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useMemo, useState } from "react";

// ─── Constants ────────────────────────────────────────────────────────────────

const ALL_CATEGORIES: ProductCategory[] = [
  "Sectionals",
  "Sofas",
  "Accent Chairs",
  "Ottomans",
  "Recliners",
  "Sofa Beds",
];

const SORT_OPTIONS: Array<{
  value: NonNullable<ProductFilters["sortBy"]>;
  label: string;
}> = [
  { value: "popular", label: "Most Popular" },
  { value: "newest", label: "New Arrivals" },
  { value: "rating", label: "Top Rated" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
];

const PRICE_RANGES = [
  { label: "Under ₹50,000", min: 0, max: 50000 },
  { label: "₹50,000 – ₹1,00,000", min: 50000, max: 100000 },
  { label: "₹1,00,000 – ₹1,50,000", min: 100000, max: 150000 },
  { label: "₹1,50,000 – ₹2,00,000", min: 150000, max: 200000 },
  { label: "Above ₹2,00,000", min: 200000, max: 999999 },
];

const MATERIALS = [
  "Premium Velvet",
  "Full-Grain Italian Leather",
  "Boucle Fabric",
  "Crushed Velvet",
  "Performance Fabric",
  "Microfiber",
  "Premium Leatherette",
  "Textured Linen",
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

// ─── FilterPanel ─────────────────────────────────────────────────────────────

interface FilterPanelProps {
  filters: ProductFilters;
  onFilterChange: (f: Partial<ProductFilters>) => void;
  onClearAll: () => void;
  activeFilterCount: number;
  selectedMaterials: string[];
  onMaterialToggle: (m: string) => void;
  selectedPriceRange: string | null;
  onPriceRangeSelect: (label: string | null, min: number, max: number) => void;
}

function FilterPanel({
  filters,
  onFilterChange,
  onClearAll,
  activeFilterCount,
  selectedMaterials,
  onMaterialToggle,
  selectedPriceRange,
  onPriceRangeSelect,
}: FilterPanelProps) {
  return (
    <div className="space-y-6" data-ocid="products.filter_panel">
      <div className="flex items-center justify-between">
        <h3 className="font-display font-semibold text-base text-foreground flex items-center gap-2">
          Filters
          {activeFilterCount > 0 && (
            <Badge className="h-5 w-5 p-0 justify-center rounded-full text-[10px]">
              {activeFilterCount}
            </Badge>
          )}
        </h3>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="text-xs text-muted-foreground hover:text-primary transition-colors font-body"
            data-ocid="products.clear_all_filters_button"
          >
            Clear all
          </button>
        )}
      </div>

      <Separator />

      {/* Category */}
      <div>
        <h4 className="font-display font-semibold text-sm text-foreground mb-3">
          Category
        </h4>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => onFilterChange({ category: undefined })}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-body transition-smooth ${
              !filters.category
                ? "bg-primary text-primary-foreground"
                : "text-foreground hover:bg-muted"
            }`}
            data-ocid="products.category_filter.all"
          >
            All
          </button>
          {ALL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() =>
                onFilterChange({
                  category: filters.category === cat ? undefined : cat,
                })
              }
              className={`w-full text-left px-3 py-2 rounded-lg text-sm font-body transition-smooth ${
                filters.category === cat
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground hover:bg-muted"
              }`}
              data-ocid={`products.category_filter.${cat.toLowerCase().replace(/\s+/g, "_")}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <Separator />

      {/* Price Range */}
      <div>
        <h4 className="font-display font-semibold text-sm text-foreground mb-3">
          Price Range
        </h4>
        <div className="space-y-1">
          {PRICE_RANGES.map((range) => (
            <button
              key={range.label}
              type="button"
              onClick={() => {
                if (selectedPriceRange === range.label) {
                  onPriceRangeSelect(null, 0, 999999);
                } else {
                  onPriceRangeSelect(range.label, range.min, range.max);
                }
              }}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm font-body transition-smooth ${
                selectedPriceRange === range.label
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground hover:bg-muted"
              }`}
              data-ocid="products.price_filter"
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      <Separator />

      {/* Material */}
      <div>
        <h4 className="font-display font-semibold text-sm text-foreground mb-3">
          Material
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {MATERIALS.map((mat) => {
            const active = selectedMaterials.includes(mat);
            return (
              <button
                key={mat}
                type="button"
                onClick={() => onMaterialToggle(mat)}
                className={`px-2.5 py-1 rounded-full text-xs font-body border transition-smooth ${
                  active
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border text-foreground hover:border-primary/50"
                }`}
                data-ocid={`products.material_filter.${mat.toLowerCase().replace(/\s+/g, "_")}`}
              >
                {mat}
              </button>
            );
          })}
        </div>
      </div>

      <Separator />

      {/* In Stock toggle */}
      <div className="flex items-center justify-between">
        <Label
          htmlFor="instock-toggle"
          className="text-sm font-body cursor-pointer"
        >
          In Stock Only
        </Label>
        <button
          id="instock-toggle"
          type="button"
          role="switch"
          aria-checked={!!filters.inStock}
          onClick={() => onFilterChange({ inStock: !filters.inStock })}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
            filters.inStock ? "bg-primary" : "bg-muted"
          }`}
          data-ocid="products.instock_switch"
        >
          <span
            className={`inline-block h-4 w-4 rounded-full bg-card shadow transition-transform ${
              filters.inStock ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </button>
      </div>
    </div>
  );
}

// ─── List View Card ───────────────────────────────────────────────────────────

function ProductListItem({
  product,
  index,
}: {
  product: ReturnType<typeof useProducts>["products"][number];
  index: number;
}) {
  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100,
      )
    : 0;

  return (
    <div
      className="bg-card rounded-xl border border-border shadow-subtle overflow-hidden flex gap-4 p-4 hover:shadow-card transition-smooth"
      data-ocid={`products.list_item.${index + 1}`}
    >
      <div className="w-28 h-24 sm:w-36 sm:h-28 shrink-0 rounded-lg overflow-hidden bg-muted">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = "none";
          }}
        />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[10px] font-body text-muted-foreground uppercase tracking-wider mb-0.5">
          {product.category}
        </p>
        <h3 className="font-display font-semibold text-sm sm:text-base text-foreground truncate mb-1">
          {product.name}
        </h3>
        <p className="text-xs text-muted-foreground font-body mb-2 hidden sm:block">
          {product.material} · {product.dimensions.length} ×{" "}
          {product.dimensions.width} × {product.dimensions.height} cm
        </p>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-display font-bold text-base text-foreground">
            {formatINR(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-muted-foreground line-through font-body">
              {formatINR(product.originalPrice)}
            </span>
          )}
          {discount >= 10 && (
            <span className="text-xs text-accent font-body font-semibold">
              -{discount}%
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Products() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [search, setSearch] = useState("");
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState<string | null>(
    null,
  );
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const { products, filters, setFilters, isLoading, categories } =
    useProducts();

  const handleFilterChange = useCallback(
    (partial: Partial<ProductFilters>) => {
      setFilters((prev) => ({ ...prev, ...partial }));
    },
    [setFilters],
  );

  const handleSearch = useCallback(
    (val: string) => {
      setSearch(val);
      setFilters((prev) => ({ ...prev, search: val || undefined }));
    },
    [setFilters],
  );

  const handleMaterialToggle = useCallback((mat: string) => {
    setSelectedMaterials((prev) =>
      prev.includes(mat) ? prev.filter((m) => m !== mat) : [...prev, mat],
    );
  }, []);

  const handlePriceRangeSelect = useCallback(
    (label: string | null, min: number, max: number) => {
      setSelectedPriceRange(label);
      if (label) {
        setFilters((prev) => ({
          ...prev,
          minPrice: min,
          maxPrice: max === 999999 ? undefined : max,
        }));
      } else {
        setFilters((prev) => ({
          ...prev,
          minPrice: undefined,
          maxPrice: undefined,
        }));
      }
    },
    [setFilters],
  );

  const handleClearAll = useCallback(() => {
    setFilters({});
    setSearch("");
    setSelectedMaterials([]);
    setSelectedPriceRange(null);
  }, [setFilters]);

  // Material filter applied on top of hook filter
  const filteredProducts = useMemo(() => {
    if (selectedMaterials.length === 0) return products;
    return products.filter((p) => selectedMaterials.includes(p.material));
  }, [products, selectedMaterials]);

  const activeFilterCount = [
    filters.category,
    filters.inStock,
    selectedPriceRange,
    selectedMaterials.length > 0 ? "mat" : null,
  ].filter(Boolean).length;

  // Active filter chips for display
  const filterChips: Array<{ label: string; onRemove: () => void }> = [
    ...(filters.category
      ? [
          {
            label: filters.category,
            onRemove: () => handleFilterChange({ category: undefined }),
          },
        ]
      : []),
    ...(selectedPriceRange
      ? [
          {
            label: selectedPriceRange,
            onRemove: () => handlePriceRangeSelect(null, 0, 999999),
          },
        ]
      : []),
    ...selectedMaterials.map((m) => ({
      label: m,
      onRemove: () => handleMaterialToggle(m),
    })),
    ...(filters.inStock
      ? [
          {
            label: "In Stock",
            onRemove: () => handleFilterChange({ inStock: false }),
          },
        ]
      : []),
  ];

  const filterPanelProps: FilterPanelProps = {
    filters,
    onFilterChange: handleFilterChange,
    onClearAll: handleClearAll,
    activeFilterCount,
    selectedMaterials,
    onMaterialToggle: handleMaterialToggle,
    selectedPriceRange,
    onPriceRangeSelect: handlePriceRangeSelect,
  };

  return (
    <div className="pb-16 lg:pb-0 min-h-screen" data-ocid="products.page">
      {/* Page header */}
      <div className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-accent font-body text-[11px] tracking-[0.2em] uppercase mb-1">
              Our collection
            </p>
            <h1 className="font-display font-bold text-3xl text-foreground">
              All Products
            </h1>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* Top toolbar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search sofas, sectionals..."
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-10 bg-card"
              data-ocid="products.search_input"
            />
          </div>

          {/* Sort dropdown */}
          <select
            value={filters.sortBy ?? "popular"}
            onChange={(e) =>
              handleFilterChange({
                sortBy: e.target.value as ProductFilters["sortBy"],
              })
            }
            className="h-10 px-3 pr-8 rounded-md border border-input bg-card text-sm font-body text-foreground focus:outline-none focus:ring-2 focus:ring-ring shrink-0"
            aria-label="Sort products"
            data-ocid="products.sort_select"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          {/* View mode toggle — desktop */}
          <div className="hidden sm:flex items-center border border-border rounded-md overflow-hidden shrink-0">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`h-10 w-10 flex items-center justify-center transition-colors ${viewMode === "grid" ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:text-foreground"}`}
              aria-label="Grid view"
              data-ocid="products.grid_view_toggle"
            >
              <Grid2X2 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={`h-10 w-10 flex items-center justify-center transition-colors ${viewMode === "list" ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:text-foreground"}`}
              aria-label="List view"
              data-ocid="products.list_view_toggle"
            >
              <LayoutList className="h-4 w-4" />
            </button>
          </div>

          {/* Mobile filter trigger */}
          <Sheet open={mobileFilterOpen} onOpenChange={setMobileFilterOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                className="lg:hidden flex items-center gap-2 shrink-0"
                data-ocid="products.mobile_filter_open_modal_button"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters &amp; Sort
                {activeFilterCount > 0 && (
                  <Badge className="h-5 w-5 p-0 justify-center rounded-full text-[10px]">
                    {activeFilterCount}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent
              side="bottom"
              className="h-[85vh] bg-card"
              data-ocid="products.mobile_filter_sheet"
            >
              <SheetHeader className="mb-4">
                <SheetTitle className="font-display text-left">
                  Filters
                </SheetTitle>
              </SheetHeader>
              <ScrollArea className="h-[calc(85vh-140px)]">
                <div className="pr-4">
                  <FilterPanel {...filterPanelProps} />
                </div>
              </ScrollArea>
              <div className="pt-4 border-t border-border">
                <Button
                  className="w-full font-display uppercase tracking-wide text-sm"
                  onClick={() => setMobileFilterOpen(false)}
                  data-ocid="products.apply_filters_button"
                >
                  Show {filteredProducts.length} Results
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Category quick-pills — mobile */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-4 lg:hidden">
          <button
            type="button"
            onClick={() => handleFilterChange({ category: undefined })}
            className={`shrink-0 px-4 py-1.5 rounded-full text-xs font-body border transition-smooth ${
              !filters.category
                ? "bg-primary text-primary-foreground border-primary"
                : "border-border text-foreground bg-card"
            }`}
            data-ocid="products.mobile_cat_filter.all"
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() =>
                handleFilterChange({
                  category: filters.category === cat ? undefined : cat,
                })
              }
              className={`shrink-0 px-4 py-1.5 rounded-full text-xs font-body border transition-smooth ${
                filters.category === cat
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border text-foreground bg-card"
              }`}
              data-ocid={`products.mobile_cat_filter.${cat.toLowerCase().replace(/\s+/g, "_")}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Active filter chips */}
        {filterChips.length > 0 && (
          <div
            className="flex flex-wrap gap-2 mb-4"
            data-ocid="products.active_filters"
          >
            {filterChips.map((chip) => (
              <span
                key={chip.label}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-body border border-primary/20"
              >
                {chip.label}
                <button
                  type="button"
                  onClick={chip.onRemove}
                  className="ml-0.5 hover:text-primary/60 transition-colors"
                  aria-label={`Remove ${chip.label} filter`}
                  data-ocid="products.remove_filter_button"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
            <button
              type="button"
              onClick={handleClearAll}
              className="text-xs text-muted-foreground hover:text-primary transition-colors font-body px-1"
              data-ocid="products.clear_all_chips_button"
            >
              Clear all
            </button>
          </div>
        )}

        {/* Main layout */}
        <div className="flex gap-6">
          {/* Desktop sidebar */}
          <aside className="hidden lg:block w-56 xl:w-64 shrink-0">
            <div className="bg-card rounded-xl border border-border p-5 sticky top-24">
              <FilterPanel {...filterPanelProps} />
            </div>
          </aside>

          {/* Product area */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-body text-muted-foreground mb-4">
              {filteredProducts.length} product
              {filteredProducts.length !== 1 ? "s" : ""}
            </p>

            {isLoading ? (
              <ProductGridSkeleton count={8} />
            ) : filteredProducts.length === 0 ? (
              <EmptyState
                variant="products"
                onAction={handleClearAll}
                data-ocid="products.empty_state"
              />
            ) : viewMode === "grid" ? (
              <div
                className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4"
                data-ocid="products.product_grid"
              >
                {filteredProducts.map((product, idx) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: Math.min(idx * 0.05, 0.4),
                    }}
                    data-ocid={`products.product_item.${idx + 1}`}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div
                className="flex flex-col gap-3"
                data-ocid="products.product_list"
              >
                {filteredProducts.map((product, idx) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.3,
                      delay: Math.min(idx * 0.04, 0.3),
                    }}
                  >
                    <ProductListItem product={product} index={idx} />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
