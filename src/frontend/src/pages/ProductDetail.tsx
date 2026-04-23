import EmptyState from "@/components/EmptyState";
import PriceDisplay from "@/components/PriceDisplay";
import RatingStars from "@/components/RatingStars";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useCart } from "@/hooks/useCart";
import { PRODUCTS, useProducts } from "@/hooks/useProducts";
import type { Product } from "@/types";
import { Link, useParams } from "@tanstack/react-router";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  Share2,
  Shield,
  ShoppingCart,
  Star,
  Truck,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

// ─── Mock reviews ────────────────────────────────────────────────────────────
const MOCK_REVIEWS = [
  {
    id: "r1",
    author: "Priya Sharma",
    city: "Bengaluru",
    rating: 5,
    date: "12 Feb 2025",
    title: "Absolutely stunning — worth every rupee",
    body: "Delivered in 8 days to Bengaluru. Assembly team was professional and the sofa looks even better in person. The fabric quality is exceptional, very different from what I've seen at physical stores. Highly recommend!",
    verified: true,
    helpful: 34,
  },
  {
    id: "r2",
    author: "Rohan Mehta",
    city: "Mumbai",
    rating: 5,
    date: "5 Mar 2025",
    title: "Transformed our living room",
    body: "We've been searching for a premium sofa for months. The AURA is exactly what we wanted — deep colour, firm cushions, solid frame. My guests keep asking where we got it. Customer service was superb too.",
    verified: true,
    helpful: 28,
  },
  {
    id: "r3",
    author: "Anjali Nair",
    city: "Hyderabad",
    rating: 4,
    date: "20 Jan 2025",
    title: "Great quality, minor delivery delay",
    body: "The sofa itself is fantastic — well-stitched, comfortable, elegant. Delivery was delayed by 3 days but Nidra kept me informed throughout. Would definitely buy again.",
    verified: true,
    helpful: 17,
  },
  {
    id: "r4",
    author: "Vikram Singh",
    city: "Delhi",
    rating: 5,
    date: "8 Apr 2025",
    title: "Premium product, premium experience",
    body: "White-glove delivery service was immaculate. The team set everything up, removed all packaging, and even arranged the sofa exactly as I wanted. The product quality matches the price.",
    verified: false,
    helpful: 22,
  },
  {
    id: "r5",
    author: "Sneha Patel",
    city: "Ahmedabad",
    rating: 4,
    date: "1 Mar 2025",
    title: "Beautiful but check dimensions first",
    body: "Stunning sofa — the colour in person is even richer than the photos. Make sure you measure your space carefully. Fits perfectly in our 18×14 ft living room. Very happy with the purchase.",
    verified: true,
    helpful: 11,
  },
];

// ─── Specs accordion item ─────────────────────────────────────────────────────
interface AccordionItemProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

function AccordionItem({
  title,
  children,
  defaultOpen = false,
}: AccordionItemProps) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div
      className="border-b border-border"
      data-ocid="product_detail.spec_accordion"
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between py-4 text-left"
        aria-expanded={open}
      >
        <span className="font-display font-semibold text-sm text-foreground">
          {title}
        </span>
        <ChevronRight
          className={`h-4 w-4 text-muted-foreground shrink-0 transition-transform duration-200 ${open ? "rotate-90" : ""}`}
        />
      </button>
      {open && (
        <div className="pb-4 text-sm font-body text-muted-foreground leading-relaxed">
          {children}
        </div>
      )}
    </div>
  );
}

// ─── Review card ──────────────────────────────────────────────────────────────
function ReviewCard({ review }: { review: (typeof MOCK_REVIEWS)[0] }) {
  return (
    <div className="bg-card rounded-xl p-5 shadow-subtle border border-border/60">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <span className="font-display font-semibold text-sm text-foreground">
              {review.author}
            </span>
            {review.verified && (
              <Badge className="text-[10px] px-1.5 py-0 bg-primary/10 text-primary border-primary/20 border">
                <Check className="h-2.5 w-2.5 mr-0.5" /> Verified
              </Badge>
            )}
          </div>
          <span className="text-xs font-body text-muted-foreground">
            {review.city} · {review.date}
          </span>
        </div>
        <div className="flex shrink-0">
          {([0, 1, 2, 3, 4] as const).map((i) => (
            <Star
              key={i}
              className={`h-3.5 w-3.5 ${i < review.rating ? "fill-accent text-accent" : "text-muted fill-muted"}`}
            />
          ))}
        </div>
      </div>
      <p className="font-display font-semibold text-sm text-foreground mb-2">
        {review.title}
      </p>
      <p className="font-body text-sm text-muted-foreground leading-relaxed">
        {review.body}
      </p>
      <p className="text-xs font-body text-muted-foreground mt-3">
        {review.helpful} people found this helpful
      </p>
    </div>
  );
}

// ─── Related product card ─────────────────────────────────────────────────────
function RelatedCard({ product }: { product: Product }) {
  const [imgErr, setImgErr] = useState(false);
  return (
    <Link
      to="/products/$id"
      params={{ id: product.id }}
      className="group shrink-0 w-44 sm:w-52 block"
      data-ocid="product_detail.related_item"
    >
      <div className="aspect-[4/3] rounded-xl overflow-hidden bg-muted mb-3 shadow-card">
        {!imgErr ? (
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
            onError={() => setImgErr(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-muted text-4xl">
            🛋️
          </div>
        )}
      </div>
      <p className="font-display font-semibold text-sm text-foreground line-clamp-1 group-hover:text-primary transition-colors">
        {product.name}
      </p>
      <p className="text-xs font-body text-muted-foreground mb-1">
        {product.dimensions.length} × {product.dimensions.width} cm
      </p>
      <p className="font-display font-bold text-sm text-foreground">
        ₹{product.price.toLocaleString("en-IN")}
      </p>
    </Link>
  );
}

// ─── Rating breakdown bar ─────────────────────────────────────────────────────
function RatingBar({
  stars,
  count,
  total,
}: { stars: number; count: number; total: number }) {
  const pct = total > 0 ? Math.round((count / total) * 100) : 0;
  return (
    <div className="flex items-center gap-2 text-xs font-body">
      <span className="w-4 text-right text-muted-foreground">{stars}</span>
      <Star className="h-3 w-3 fill-accent text-accent shrink-0" />
      <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full bg-accent rounded-full"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="w-6 text-muted-foreground">{count}</span>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function ProductDetailPage() {
  const { id } = useParams({ from: "/products/$id" });
  const { getProduct } = useProducts();
  const { addToCart, isInCart } = useCart(PRODUCTS);
  const product = getProduct(id);

  const [selectedColor, setSelectedColor] = useState(product?.colors[0] ?? "");
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const [reviewSort, setReviewSort] = useState<"recent" | "helpful">("recent");
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const relatedScrollRef = useRef<HTMLDivElement>(null);

  // Reset state when product changes
  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0]);
      setSelectedImage(0);
      setQuantity(1);
      setAdded(false);
      setImageLoaded(false);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20">
        <EmptyState
          title="Product not found"
          description="This product may have been removed or the link is invalid."
          actionLabel="Browse All Products"
          actionHref="/products"
        />
      </div>
    );
  }

  const inCart = isInCart(product.id);
  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100,
      )
    : 0;

  const handleAddToCart = () => {
    addToCart(product.id, quantity, selectedColor);
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({ title: product.name, url: window.location.href });
    } else {
      await navigator.clipboard.writeText(window.location.href);
    }
  };

  const prevImage = () => setSelectedImage((i) => Math.max(0, i - 1));
  const nextImage = () =>
    setSelectedImage((i) => Math.min(product.images.length - 1, i + 1));

  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id,
  );
  const sortedReviews = [...MOCK_REVIEWS].sort((a, b) =>
    reviewSort === "helpful"
      ? b.helpful - a.helpful
      : new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
  const visibleReviews = showAllReviews
    ? sortedReviews
    : sortedReviews.slice(0, 3);

  const scrollRelated = (dir: "left" | "right") => {
    relatedScrollRef.current?.scrollBy({
      left: dir === "left" ? -220 : 220,
      behavior: "smooth",
    });
  };

  // Rating distribution
  const ratingDist = [5, 4, 3, 2, 1].map((s) => ({
    stars: s,
    count: MOCK_REVIEWS.filter((r) => r.rating === s).length,
  }));

  return (
    <div
      className="pb-20 lg:pb-0 bg-background"
      data-ocid="product_detail.page"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-10">
        {/* Breadcrumb */}
        <nav
          className="flex items-center gap-1.5 text-xs font-body text-muted-foreground mb-8"
          aria-label="Breadcrumb"
        >
          <Link
            to="/"
            className="hover:text-foreground transition-colors"
            data-ocid="product_detail.home_link"
          >
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <Link
            to="/products"
            className="hover:text-foreground transition-colors"
            data-ocid="product_detail.products_link"
          >
            Collections
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground truncate max-w-[200px]">
            {product.name}
          </span>
        </nav>

        {/* Product layout — stacked on mobile, side-by-side on desktop */}
        <div className="grid lg:grid-cols-[1fr_1fr] gap-8 xl:gap-14">
          {/* ── Left: Image Gallery ── */}
          <div
            data-ocid="product_detail.images"
            className="lg:sticky lg:top-24 lg:self-start"
          >
            {/* Main image */}
            <div className="relative rounded-2xl overflow-hidden bg-muted shadow-elevated aspect-[4/3] lg:aspect-square mb-3">
              {!imageLoaded && (
                <Skeleton className="absolute inset-0 rounded-2xl" />
              )}
              <img
                key={product.images[selectedImage]}
                src={product.images[selectedImage] ?? product.images[0]}
                alt={`${product.name} — view ${selectedImage + 1}`}
                className={`w-full h-full object-cover transition-opacity duration-300 ${imageLoaded ? "opacity-100" : "opacity-0"}`}
                onLoad={() => setImageLoaded(true)}
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "/assets/images/placeholder.svg";
                  setImageLoaded(true);
                }}
              />

              {/* Prev/Next nav */}
              {product.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prevImage}
                    disabled={selectedImage === 0}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center shadow-card hover:bg-card transition-smooth disabled:opacity-30"
                    data-ocid="product_detail.image_prev"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextImage}
                    disabled={selectedImage === product.images.length - 1}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center shadow-card hover:bg-card transition-smooth disabled:opacity-30"
                    data-ocid="product_detail.image_next"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              )}

              {/* Badge overlays */}
              <div className="absolute top-4 left-4 flex flex-col gap-1.5">
                {discount >= 10 && (
                  <Badge className="bg-accent text-accent-foreground text-xs font-display font-semibold px-2.5 py-1 shadow-card">
                    Save {discount}%
                  </Badge>
                )}
                {product.tags.includes("bestseller") && (
                  <Badge
                    variant="secondary"
                    className="text-xs font-display font-semibold px-2.5 py-1 shadow-card"
                  >
                    Bestseller
                  </Badge>
                )}
              </div>

              {/* Image counter */}
              {product.images.length > 1 && (
                <div className="absolute bottom-4 right-4 bg-foreground/70 text-card text-[10px] font-body px-2 py-0.5 rounded-full">
                  {selectedImage + 1} / {product.images.length}
                </div>
              )}
            </div>

            {/* Thumbnails — horizontal scroll on mobile */}
            {product.images.length > 1 && (
              <div
                className="flex gap-2 overflow-x-auto pb-1 scrollbar-none"
                data-ocid="product_detail.thumbnails"
              >
                {product.images.map((img, idx) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => {
                      setSelectedImage(idx);
                      setImageLoaded(false);
                    }}
                    aria-label={`View image ${idx + 1}`}
                    className={`shrink-0 h-16 w-16 sm:h-20 sm:w-20 rounded-lg overflow-hidden border-2 transition-smooth ${selectedImage === idx ? "border-primary shadow-card" : "border-border opacity-70 hover:opacity-100 hover:border-primary/50"}`}
                    data-ocid={`product_detail.thumbnail.${idx + 1}`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} view ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ── Right: Product Info ── */}
          <div data-ocid="product_detail.info">
            {/* Header row */}
            <div className="flex items-start justify-between gap-3 mb-1">
              <div className="min-w-0">
                <Badge
                  variant="secondary"
                  className="mb-2 text-xs tracking-wide uppercase font-body font-semibold"
                >
                  {product.category}
                </Badge>
                <h1 className="font-display font-bold text-2xl sm:text-3xl xl:text-4xl text-foreground leading-tight">
                  {product.name}
                </h1>
              </div>
              <div className="flex shrink-0 gap-1 mt-1">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label="Share product"
                  onClick={handleShare}
                  className="text-muted-foreground hover:text-foreground"
                  data-ocid="product_detail.share_button"
                >
                  <Share2 className="h-4 w-4" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label={
                    wishlisted ? "Remove from wishlist" : "Add to wishlist"
                  }
                  onClick={() => setWishlisted((w) => !w)}
                  className={
                    wishlisted
                      ? "text-accent"
                      : "text-muted-foreground hover:text-accent"
                  }
                  data-ocid="product_detail.wishlist_toggle"
                >
                  <Heart
                    className={`h-5 w-5 transition-smooth ${wishlisted ? "fill-accent" : ""}`}
                  />
                </Button>
              </div>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-5 mt-3">
              <RatingStars
                rating={product.rating}
                reviewCount={product.reviewCount}
                size="sm"
              />
              <span className="text-xs font-body text-muted-foreground">
                SKU: {product.sku}
              </span>
            </div>

            {/* Price */}
            <div className="mb-4">
              <PriceDisplay
                amount={product.price}
                originalAmount={product.originalPrice}
                size="xl"
              />
              {discount >= 10 && (
                <p className="text-xs font-body text-accent font-semibold mt-1">
                  You save ₹
                  {(product.originalPrice! - product.price).toLocaleString(
                    "en-IN",
                  )}
                </p>
              )}
              <p className="text-xs font-body text-muted-foreground mt-1">
                Inclusive of all taxes
              </p>
            </div>

            <Separator className="my-5" />

            {/* Description */}
            <p className="font-body text-muted-foreground text-sm leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Colour selector */}
            <div className="mb-6">
              <p className="font-body text-sm font-semibold text-foreground mb-3">
                Colour:{" "}
                <span className="font-normal text-muted-foreground">
                  {selectedColor}
                </span>
              </p>
              <div
                className="flex flex-wrap gap-2"
                data-ocid="product_detail.color_options"
              >
                {product.colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 rounded-lg text-xs font-body font-medium border transition-smooth ${selectedColor === color ? "border-primary bg-primary/10 text-primary shadow-subtle" : "border-border hover:border-primary/60 text-foreground bg-card"}`}
                    data-ocid="product_detail.color_option"
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Fabric / Material info */}
            <div className="bg-muted/50 rounded-xl px-4 py-3.5 mb-6 border border-border/50">
              <p className="text-[11px] font-body text-muted-foreground uppercase tracking-wider mb-1">
                Material
              </p>
              <p className="font-display font-semibold text-sm text-foreground">
                {product.material}
              </p>
            </div>

            {/* Quantity selector */}
            <div className="flex items-center gap-4 mb-6">
              <p className="font-body text-sm font-semibold text-foreground">
                Qty:
              </p>
              <div className="flex items-center border border-border rounded-xl overflow-hidden bg-card">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex items-center justify-center h-10 w-10 hover:bg-muted transition-colors text-foreground disabled:opacity-40"
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                  data-ocid="product_detail.qty_decrease"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span
                  className="px-4 py-2 font-display font-bold text-foreground min-w-[3rem] text-center text-sm"
                  data-ocid="product_detail.qty_value"
                >
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((q) => Math.min(product.stockCount, q + 1))
                  }
                  className="flex items-center justify-center h-10 w-10 hover:bg-muted transition-colors text-foreground disabled:opacity-40"
                  disabled={quantity >= product.stockCount}
                  aria-label="Increase quantity"
                  data-ocid="product_detail.qty_increase"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="text-xs font-body text-muted-foreground">
                {product.stockCount <= 5 ? (
                  <span className="text-accent font-semibold">
                    Only {product.stockCount} left!
                  </span>
                ) : (
                  <span>{product.stockCount} in stock</span>
                )}
              </p>
            </div>

            {/* CTAs */}
            <div
              className="flex gap-3 mb-6"
              data-ocid="product_detail.cta_section"
            >
              <Button
                size="lg"
                className="flex-1 h-13 text-base font-display font-semibold tracking-wide bg-primary text-primary-foreground hover:bg-primary/90 shadow-elevated transition-smooth"
                onClick={handleAddToCart}
                disabled={added || !product.inStock}
                data-ocid="product_detail.add_to_cart_button"
              >
                {added ? (
                  <>
                    <Check className="h-5 w-5 mr-2" />
                    Added to Cart
                  </>
                ) : inCart ? (
                  <>
                    <ShoppingCart className="h-5 w-5 mr-2" />
                    Update Cart
                  </>
                ) : (
                  <>
                    <ShoppingCart className="h-5 w-5 mr-2" />
                    Add to Cart
                  </>
                )}
              </Button>
              <Link
                to="/cart"
                className="inline-flex items-center justify-center h-12 px-5 rounded-lg border border-primary text-primary font-display font-semibold text-sm hover:bg-primary/5 transition-smooth shrink-0"
                data-ocid="product_detail.buy_now_button"
              >
                Buy Now
              </Link>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {[
                { icon: Truck, label: "Free Delivery", sub: "Above ₹50,000" },
                { icon: Shield, label: "5-Year Warranty", sub: "Manufacturer" },
                {
                  icon: RotateCcw,
                  label: "30-Day Returns",
                  sub: "Hassle-free",
                },
              ].map(({ icon: Icon, label, sub }) => (
                <div
                  key={label}
                  className="flex flex-col items-center text-center bg-muted/40 rounded-xl p-3 border border-border/50 gap-1.5"
                >
                  <Icon className="h-5 w-5 text-primary" />
                  <p className="text-[11px] font-display font-semibold text-foreground leading-tight">
                    {label}
                  </p>
                  <p className="text-[10px] font-body text-muted-foreground">
                    {sub}
                  </p>
                </div>
              ))}
            </div>

            {/* Specs accordion */}
            <div data-ocid="product_detail.specs_section">
              <AccordionItem title="Dimensions & Size" defaultOpen>
                <table className="w-full text-sm">
                  <tbody>
                    <tr className="border-b border-border/40">
                      <td className="py-2 text-muted-foreground w-1/2">
                        Length
                      </td>
                      <td className="py-2 font-semibold text-foreground">
                        {product.dimensions.length} cm
                      </td>
                    </tr>
                    <tr className="border-b border-border/40">
                      <td className="py-2 text-muted-foreground">
                        Width (Depth)
                      </td>
                      <td className="py-2 font-semibold text-foreground">
                        {product.dimensions.width} cm
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 text-muted-foreground">Height</td>
                      <td className="py-2 font-semibold text-foreground">
                        {product.dimensions.height} cm
                      </td>
                    </tr>
                  </tbody>
                </table>
              </AccordionItem>
              <AccordionItem title="Materials & Construction">
                <ul className="space-y-1.5">
                  <li>
                    Upholstery:{" "}
                    <span className="text-foreground font-medium">
                      {product.material}
                    </span>
                  </li>
                  <li>
                    Frame:{" "}
                    <span className="text-foreground font-medium">
                      Kiln-dried solid sheesham wood
                    </span>
                  </li>
                  <li>
                    Filling:{" "}
                    <span className="text-foreground font-medium">
                      High-density foam (35 kg/m³) + sinuous spring base
                    </span>
                  </li>
                  <li>
                    Legs:{" "}
                    <span className="text-foreground font-medium">
                      Solid teak with matte finish
                    </span>
                  </li>
                </ul>
              </AccordionItem>
              <AccordionItem title="Care Instructions">
                <ul className="space-y-1.5">
                  <li>Vacuum regularly with a soft brush attachment</li>
                  <li>Spot clean with a dry cloth; avoid soaking</li>
                  <li>Keep away from direct sunlight to preserve colour</li>
                  <li>Professional cleaning recommended annually</li>
                </ul>
              </AccordionItem>
              <AccordionItem title="Warranty & Returns">
                <ul className="space-y-1.5">
                  <li>
                    5-year structural warranty against manufacturing defects
                  </li>
                  <li>
                    1-year fabric warranty against pilling and seam breakage
                  </li>
                  <li>
                    30-day returns — full refund if product is unused and in
                    original packaging
                  </li>
                  <li>
                    Free pickup for returns across all major Indian cities
                  </li>
                </ul>
              </AccordionItem>
              <AccordionItem title="Delivery & Installation">
                <ul className="space-y-1.5">
                  <li>
                    Free white-glove delivery + professional assembly included
                  </li>
                  <li>Estimated delivery: 7–14 business days</li>
                  <li>Delivery available across 200+ Indian cities</li>
                  <li>Track your order via SMS + email updates</li>
                </ul>
              </AccordionItem>
            </div>
          </div>
        </div>

        {/* ── Reviews Section ── */}
        <section className="mt-20" data-ocid="product_detail.reviews_section">
          <Separator className="mb-10" />
          <div className="grid lg:grid-cols-[280px_1fr] gap-8 lg:gap-14">
            {/* Rating summary sidebar */}
            <div>
              <h2 className="font-display font-bold text-2xl text-foreground mb-6">
                Customer Reviews
              </h2>
              <div className="flex items-end gap-4 mb-6">
                <span className="font-display font-bold text-5xl text-foreground">
                  {product.rating.toFixed(1)}
                </span>
                <div>
                  <div className="flex mb-1">
                    {([0, 1, 2, 3, 4] as const).map((i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${i < Math.floor(product.rating) ? "fill-accent text-accent" : "text-muted fill-muted"}`}
                      />
                    ))}
                  </div>
                  <p className="text-xs font-body text-muted-foreground">
                    {product.reviewCount.toLocaleString("en-IN")} reviews
                  </p>
                </div>
              </div>
              <div className="space-y-2">
                {ratingDist.map(({ stars, count }) => (
                  <RatingBar
                    key={stars}
                    stars={stars}
                    count={count}
                    total={MOCK_REVIEWS.length}
                  />
                ))}
              </div>
            </div>

            {/* Reviews list */}
            <div>
              {/* Sort control */}
              <div className="flex items-center justify-between mb-6">
                <p className="text-sm font-body text-muted-foreground">
                  {MOCK_REVIEWS.length} reviews
                </p>
                <div
                  className="flex gap-2"
                  data-ocid="product_detail.review_sort"
                >
                  {(["recent", "helpful"] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setReviewSort(s)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-body font-medium transition-smooth capitalize ${reviewSort === s ? "bg-primary text-primary-foreground" : "border border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"}`}
                      data-ocid={`product_detail.sort_${s}`}
                    >
                      {s === "recent" ? "Most Recent" : "Most Helpful"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {visibleReviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>

              {MOCK_REVIEWS.length > 3 && (
                <button
                  type="button"
                  onClick={() => setShowAllReviews((v) => !v)}
                  className="mt-6 text-sm font-body font-semibold text-primary hover:text-primary/80 transition-colors underline-offset-2 hover:underline"
                  data-ocid="product_detail.show_all_reviews"
                >
                  {showAllReviews
                    ? "Show fewer reviews"
                    : `Show all ${MOCK_REVIEWS.length} reviews`}
                </button>
              )}
            </div>
          </div>
        </section>

        {/* ── Related Products ── */}
        {related.length > 0 && (
          <section className="mt-20" data-ocid="product_detail.related_section">
            <Separator className="mb-10" />
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display font-bold text-2xl text-foreground">
                You May Also Like
              </h2>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => scrollRelated("left")}
                  aria-label="Scroll related products left"
                  className="h-9 w-9 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-smooth"
                  data-ocid="product_detail.related_prev"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollRelated("right")}
                  aria-label="Scroll related products right"
                  className="h-9 w-9 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-smooth"
                  data-ocid="product_detail.related_next"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Horizontal scroll container */}
            <div
              ref={relatedScrollRef}
              className="flex gap-4 overflow-x-auto pb-4 scrollbar-none snap-x snap-mandatory"
              data-ocid="product_detail.related_list"
            >
              {related.map((p) => (
                <div key={p.id} className="snap-start">
                  <RelatedCard product={p} />
                </div>
              ))}
            </div>

            <Link
              to="/products"
              className="mt-6 inline-flex items-center gap-2 text-sm font-body font-semibold text-primary hover:text-primary/80 transition-colors"
              data-ocid="product_detail.view_all_link"
            >
              View all collections <ChevronRight className="h-4 w-4" />
            </Link>
          </section>
        )}
      </div>
    </div>
  );
}
