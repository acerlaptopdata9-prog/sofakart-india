import EmptyState from "@/components/EmptyState";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/useCart";
import { PRODUCTS } from "@/hooks/useProducts";
import { Heart, Share2, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const WISHLIST_KEY = "nidra_wishlist";

function loadWishlist(): string[] {
  try {
    const raw = localStorage.getItem(WISHLIST_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

function saveWishlist(ids: string[]): void {
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(ids));
}

const DEFAULT_IDS = ["p2", "p5", "p4"];

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState<string[]>(() => {
    const stored = loadWishlist();
    if (stored.length === 0) {
      saveWishlist(DEFAULT_IDS);
      return DEFAULT_IDS;
    }
    return stored;
  });

  const { addToCart } = useCart();
  const wishlistedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  const handleToggle = (id: string) => {
    const updated = wishlist.includes(id)
      ? wishlist.filter((x) => x !== id)
      : [...wishlist, id];
    setWishlist(updated);
    saveWishlist(updated);
    if (wishlist.includes(id)) {
      toast.success("Removed from wishlist");
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: "My Nidra Living Wishlist",
          text: "Check out my curated sofa collection!",
          url: window.location.href,
        })
        .catch(() => null);
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Wishlist link copied!");
    }
  };

  const handleAddAll = () => {
    const inStock = wishlistedProducts.filter((p) => p.inStock);
    for (const p of inStock) {
      addToCart(p.id, 1);
    }
    toast.success(`${inStock.length} items added to cart`);
  };

  return (
    <div
      className="min-h-screen bg-background pb-16 lg:pb-0"
      data-ocid="wishlist.page"
    >
      <div className="max-w-5xl mx-auto px-4 py-8 sm:py-12">
        {/* Page header */}
        <div className="flex items-start justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] font-body text-muted-foreground uppercase tracking-widest mb-1">
              My Account
            </p>
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-foreground flex items-center gap-2">
              <Heart className="h-6 w-6 text-accent fill-accent/20" />
              Wishlist
            </h1>
            {wishlistedProducts.length > 0 && (
              <p className="text-sm font-body text-muted-foreground mt-1">
                {wishlistedProducts.length}{" "}
                {wishlistedProducts.length === 1 ? "piece" : "pieces"} saved
              </p>
            )}
          </div>
          {wishlistedProducts.length > 0 && (
            <Button
              variant="outline"
              size="sm"
              className="gap-2 shrink-0"
              onClick={handleShare}
              data-ocid="wishlist.share_button"
            >
              <Share2 className="h-4 w-4" />
              Share
            </Button>
          )}
        </div>

        {wishlistedProducts.length === 0 ? (
          <div data-ocid="wishlist.empty_state">
            <EmptyState
              variant="wishlist"
              title="Your wishlist is empty"
              description="Save pieces you love by tapping the heart icon on any product."
              actionLabel="Explore Collection"
              actionHref="/products"
            />
          </div>
        ) : (
          <>
            <div
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
              data-ocid="wishlist.list"
            >
              {wishlistedProducts.map((product, idx) => (
                <div key={product.id} data-ocid={`wishlist.item.${idx + 1}`}>
                  <ProductCard
                    product={product}
                    isWishlisted
                    onWishlistToggle={handleToggle}
                  />
                </div>
              ))}
            </div>

            {/* Add all CTA */}
            <div className="mt-8 bg-muted/40 rounded-xl border border-border p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="font-display font-semibold text-sm text-foreground">
                  Love everything in your list?
                </p>
                <p className="text-xs font-body text-muted-foreground mt-0.5">
                  Add all in-stock pieces to your cart in one click.
                </p>
              </div>
              <Button
                className="gap-2 w-full sm:w-auto shrink-0"
                onClick={handleAddAll}
                data-ocid="wishlist.add_all_button"
              >
                <ShoppingCart className="h-4 w-4" />
                Add All to Cart
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
