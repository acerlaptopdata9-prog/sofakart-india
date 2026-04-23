import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Heart, Package, Search, ShoppingBag } from "lucide-react";

type EmptyStateVariant =
  | "cart"
  | "orders"
  | "wishlist"
  | "products"
  | "search"
  | "generic";

interface EmptyStateProps {
  variant?: EmptyStateVariant;
  title?: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
  className?: string;
}

const DEFAULTS: Record<
  EmptyStateVariant,
  {
    icon: React.ReactNode;
    title: string;
    description: string;
    actionLabel: string;
    actionHref: string;
  }
> = {
  cart: {
    icon: <ShoppingBag className="h-12 w-12 text-muted-foreground/40" />,
    title: "Your cart is empty",
    description:
      "Add some beautiful pieces to your cart and they will appear here.",
    actionLabel: "Browse Collections",
    actionHref: "/products",
  },
  orders: {
    icon: <Package className="h-12 w-12 text-muted-foreground/40" />,
    title: "No orders yet",
    description:
      "Your order history will appear here once you make your first purchase.",
    actionLabel: "Start Shopping",
    actionHref: "/products",
  },
  wishlist: {
    icon: <Heart className="h-12 w-12 text-muted-foreground/40" />,
    title: "Your wishlist is empty",
    description:
      "Save pieces you love and find them here whenever you are ready.",
    actionLabel: "Explore Sofas",
    actionHref: "/products",
  },
  products: {
    icon: <ShoppingBag className="h-12 w-12 text-muted-foreground/40" />,
    title: "No products found",
    description:
      "We could not find any products matching your criteria. Try adjusting your filters.",
    actionLabel: "Clear Filters",
    actionHref: "/products",
  },
  search: {
    icon: <Search className="h-12 w-12 text-muted-foreground/40" />,
    title: "No results found",
    description:
      "We could not find anything matching your search. Try different keywords.",
    actionLabel: "Browse All",
    actionHref: "/products",
  },
  generic: {
    icon: <Package className="h-12 w-12 text-muted-foreground/40" />,
    title: "Nothing here yet",
    description: "This section is empty. Check back later.",
    actionLabel: "Go Home",
    actionHref: "/",
  },
};

export default function EmptyState({
  variant = "generic",
  title,
  description,
  actionLabel,
  actionHref,
  onAction,
  className = "",
}: EmptyStateProps) {
  const defaults = DEFAULTS[variant];

  return (
    <div
      className={`flex flex-col items-center justify-center py-20 px-6 text-center ${className}`}
      data-ocid="empty_state"
    >
      <div className="mb-5 opacity-60">{defaults.icon}</div>
      <h3 className="font-display font-semibold text-xl text-foreground mb-2">
        {title ?? defaults.title}
      </h3>
      <p className="text-sm font-body text-muted-foreground max-w-xs leading-relaxed mb-6">
        {description ?? defaults.description}
      </p>
      {onAction ? (
        <Button onClick={onAction} data-ocid="empty_state.primary_button">
          {actionLabel ?? defaults.actionLabel}
        </Button>
      ) : (
        <Link to={(actionHref ?? defaults.actionHref) as "/"}>
          <Button data-ocid="empty_state.primary_button">
            {actionLabel ?? defaults.actionLabel}
          </Button>
        </Link>
      )}
    </div>
  );
}
