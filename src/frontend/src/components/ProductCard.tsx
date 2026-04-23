import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/useCart";
import type { Product } from "@/types";
import { Link } from "@tanstack/react-router";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
  onWishlistToggle?: (id: string) => void;
  isWishlisted?: boolean;
}

function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function ProductCard({
  product,
  onWishlistToggle,
  isWishlisted = false,
}: ProductCardProps) {
  const { addToCart, isInCart } = useCart();
  const [imgError, setImgError] = useState(false);
  const inCart = isInCart(product.id);

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100,
      )
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product.id, 1);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onWishlistToggle?.(product.id);
  };

  return (
    <Link
      to="/products/$id"
      params={{ id: product.id }}
      className="group block bg-card rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-smooth"
      data-ocid="product.card"
    >
      {/* Product image */}
      <div className="relative aspect-[4/3] bg-muted overflow-hidden">
        {!imgError ? (
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-muted">
            <span className="text-4xl">🛋️</span>
          </div>
        )}

        {/* Wishlist button */}
        <button
          type="button"
          onClick={handleWishlist}
          className="absolute top-3 right-3 h-8 w-8 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center shadow-subtle hover:scale-110 transition-smooth"
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          data-ocid="product.wishlist_button"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${isWishlisted ? "fill-accent text-accent" : "text-muted-foreground"}`}
          />
        </button>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {discount >= 10 && (
            <Badge
              className="text-[10px] px-1.5 py-0.5 bg-accent text-accent-foreground"
              data-ocid="product.discount_badge"
            >
              -{discount}%
            </Badge>
          )}
          {product.tags.includes("bestseller") && (
            <Badge
              variant="secondary"
              className="text-[10px] px-1.5 py-0.5"
              data-ocid="product.bestseller_badge"
            >
              Bestseller
            </Badge>
          )}
        </div>
      </div>

      {/* Product info */}
      <div className="p-4">
        <p className="text-[11px] font-body text-muted-foreground uppercase tracking-wider mb-1">
          {product.category}
        </p>
        <h3 className="font-display font-semibold text-base text-foreground mb-1 line-clamp-1">
          {product.name}
        </h3>
        <p className="text-xs text-muted-foreground font-body mb-3">
          {product.dimensions.length} × {product.dimensions.width} ×{" "}
          {product.dimensions.height} cm
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex">
            {([0, 1, 2, 3, 4] as const).map((i) => (
              <Star
                key={i}
                className={`h-3 w-3 ${i < Math.floor(product.rating) ? "fill-accent text-accent" : "text-muted fill-muted"}`}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground font-body">
            ({product.reviewCount})
          </span>
        </div>

        {/* Price and CTA */}
        <div className="flex items-end justify-between gap-2">
          <div>
            <p className="font-display font-bold text-lg text-foreground">
              {formatINR(product.price)}
            </p>
            {product.originalPrice && (
              <p className="text-xs text-muted-foreground line-through font-body">
                {formatINR(product.originalPrice)}
              </p>
            )}
          </div>
          <Button
            size="sm"
            variant={inCart ? "secondary" : "default"}
            className="shrink-0 text-xs h-8"
            onClick={handleAddToCart}
            data-ocid="product.add_to_cart_button"
          >
            <ShoppingCart className="h-3.5 w-3.5 mr-1" />
            {inCart ? "Added" : "Add"}
          </Button>
        </div>
      </div>
    </Link>
  );
}
