import EmptyState from "@/components/EmptyState";
import { formatINR } from "@/components/PriceDisplay";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/hooks/useCart";
import { PRODUCTS } from "@/hooks/useProducts";
import type { PromoValidation } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  ShieldCheck,
  Truck,
  X,
} from "lucide-react";
import { useState } from "react";

// Mock promo codes for demo
const PROMO_CODES: Record<string, PromoValidation> = {
  NIDRA10: {
    code: "NIDRA10",
    isValid: true,
    discountType: "percent",
    discountValue: 10,
    minOrderAmount: 20000,
    message: "10% off applied!",
  },
  FLAT5000: {
    code: "FLAT5000",
    isValid: true,
    discountType: "flat",
    discountValue: 5000,
    minOrderAmount: 50000,
    message: "₹5,000 off applied!",
  },
  WELCOME15: {
    code: "WELCOME15",
    isValid: true,
    discountType: "percent",
    discountValue: 15,
    minOrderAmount: 30000,
    message: "15% welcome discount applied!",
  },
};

export default function CartPage() {
  const { items, totalItems, totalAmount, updateQuantity, removeFromCart } =
    useCart(PRODUCTS);
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<PromoValidation | null>(
    null,
  );
  const [promoError, setPromoError] = useState("");
  const [promoLoading, setPromoLoading] = useState(false);

  const deliveryFee = totalAmount >= 50000 ? 0 : 999;

  const discountAmount = appliedPromo
    ? appliedPromo.discountType === "percent"
      ? Math.round((totalAmount * appliedPromo.discountValue) / 100)
      : appliedPromo.discountValue
    : 0;

  const finalAmount = totalAmount + deliveryFee - discountAmount;

  const handleApplyPromo = () => {
    if (!promoCode.trim()) return;
    setPromoLoading(true);
    setPromoError("");
    // Simulate API delay
    setTimeout(() => {
      const promo = PROMO_CODES[promoCode.toUpperCase()];
      if (!promo) {
        setPromoError("Invalid promo code. Please try again.");
        setAppliedPromo(null);
      } else if (promo.minOrderAmount && totalAmount < promo.minOrderAmount) {
        setPromoError(
          `Minimum order of ${formatINR(promo.minOrderAmount)} required for this code.`,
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
    return (
      <div className="container mx-auto px-4 py-8 pb-20 lg:pb-8">
        <EmptyState variant="cart" />
      </div>
    );
  }

  return (
    <div className="pb-24 lg:pb-0" data-ocid="cart.page">
      <div className="bg-muted/40 border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <h1 className="font-display font-bold text-2xl text-foreground">
            Shopping Cart{" "}
            <span className="text-muted-foreground font-body font-normal text-base">
              ({totalItems} {totalItems === 1 ? "item" : "items"})
            </span>
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart items */}
          <div
            className="lg:col-span-2 flex flex-col gap-4"
            data-ocid="cart.items_list"
          >
            {items.map((item, idx) => {
              const product = item.product;
              if (!product) return null;
              const itemTotal = product.price * item.quantity;
              return (
                <div
                  key={`${item.productId}-${item.color ?? "default"}`}
                  className="bg-card rounded-2xl shadow-card border border-border/50 overflow-hidden"
                  data-ocid={`cart.item.${idx + 1}`}
                >
                  <div className="flex gap-0">
                    {/* Product image */}
                    <Link
                      to="/products/$id"
                      params={{ id: product.id }}
                      className="shrink-0 w-28 sm:w-36 h-28 sm:h-36 bg-muted overflow-hidden"
                      data-ocid={`cart.item_link.${idx + 1}`}
                    >
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover hover:scale-105 transition-smooth"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            "/assets/images/placeholder.svg";
                        }}
                      />
                    </Link>

                    {/* Product details */}
                    <div className="flex-1 min-w-0 p-4 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <Link
                            to="/products/$id"
                            params={{ id: product.id }}
                            className="font-display font-semibold text-sm sm:text-base text-foreground hover:text-primary transition-colors line-clamp-2 leading-snug"
                          >
                            {product.name}
                          </Link>
                          <div className="flex flex-wrap gap-2 mt-1.5">
                            {item.color && (
                              <span className="inline-flex items-center gap-1 text-xs font-body text-muted-foreground bg-muted rounded-full px-2 py-0.5">
                                <span
                                  className="w-2 h-2 rounded-full border border-border inline-block"
                                  style={{
                                    backgroundColor: item.color.toLowerCase(),
                                  }}
                                />
                                {item.color}
                              </span>
                            )}
                            <span className="text-xs font-body text-muted-foreground bg-muted rounded-full px-2 py-0.5">
                              {product.material}
                            </span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            removeFromCart(item.productId, item.color)
                          }
                          className="text-muted-foreground hover:text-destructive transition-colors shrink-0 p-1 rounded-lg hover:bg-destructive/10"
                          aria-label="Remove item from cart"
                          data-ocid={`cart.remove_button.${idx + 1}`}
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-3 gap-2">
                        {/* Quantity stepper */}
                        <div className="flex items-center border border-border rounded-xl overflow-hidden shadow-subtle">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.productId,
                                item.quantity - 1,
                                item.color,
                              )
                            }
                            className="w-9 h-9 flex items-center justify-center hover:bg-muted transition-colors text-foreground disabled:opacity-40"
                            aria-label="Decrease quantity"
                            data-ocid={`cart.qty_decrease.${idx + 1}`}
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-9 text-center font-body font-semibold text-sm text-foreground">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.productId,
                                item.quantity + 1,
                                item.color,
                              )
                            }
                            className="w-9 h-9 flex items-center justify-center hover:bg-muted transition-colors text-foreground"
                            aria-label="Increase quantity"
                            data-ocid={`cart.qty_increase.${idx + 1}`}
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        {/* Item price */}
                        <div className="text-right">
                          <p className="font-display font-bold text-base text-foreground">
                            {formatINR(itemTotal)}
                          </p>
                          {item.quantity > 1 && (
                            <p className="text-xs font-body text-muted-foreground">
                              {formatINR(product.price)} each
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Trust badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-2">
              {[
                {
                  icon: <Truck className="h-4 w-4" />,
                  text: "Free delivery on orders above ₹50,000",
                },
                {
                  icon: <ShieldCheck className="h-4 w-4" />,
                  text: "5-year warranty on all sofas",
                },
                {
                  icon: <CheckCircle2 className="h-4 w-4" />,
                  text: "Easy 30-day returns",
                },
              ].map((badge) => (
                <div
                  key={badge.text}
                  className="flex items-center gap-2 bg-muted/50 rounded-xl p-3 text-xs font-body text-muted-foreground"
                >
                  <span className="text-primary shrink-0">{badge.icon}</span>
                  <span>{badge.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Order summary (desktop) */}
          <div
            className="lg:col-span-1 hidden lg:block"
            data-ocid="cart.summary"
          >
            <div className="bg-card rounded-2xl shadow-card border border-border/50 sticky top-28 overflow-hidden">
              <div className="p-6 border-b border-border/50">
                <h2 className="font-display font-semibold text-lg text-foreground">
                  Order Summary
                </h2>
              </div>

              <div className="p-6 space-y-4">
                {/* Price breakdown */}
                <div className="flex flex-col gap-3 text-sm font-body">
                  <div className="flex justify-between text-foreground">
                    <span className="text-muted-foreground">
                      Subtotal ({totalItems}{" "}
                      {totalItems === 1 ? "item" : "items"})
                    </span>
                    <span className="font-semibold">
                      {formatINR(totalAmount)}
                    </span>
                  </div>
                  <div className="flex justify-between text-foreground">
                    <span className="text-muted-foreground">Delivery</span>
                    <span
                      className={
                        deliveryFee === 0
                          ? "font-semibold text-accent"
                          : "font-semibold"
                      }
                    >
                      {deliveryFee === 0 ? "FREE" : formatINR(deliveryFee)}
                    </span>
                  </div>
                  {deliveryFee > 0 && (
                    <p className="text-xs text-muted-foreground bg-muted/50 rounded-lg px-3 py-2">
                      Add {formatINR(50000 - totalAmount)} more for free
                      delivery
                    </p>
                  )}
                  {appliedPromo && (
                    <div className="flex justify-between text-accent">
                      <span className="flex items-center gap-1">
                        <CheckCircle2 className="h-3 w-3" />
                        {appliedPromo.code}
                      </span>
                      <span className="font-semibold">
                        −{formatINR(discountAmount)}
                      </span>
                    </div>
                  )}
                </div>

                <Separator />

                <div className="flex justify-between text-foreground font-bold text-lg">
                  <span className="font-display">Total</span>
                  <span className="font-display">{formatINR(finalAmount)}</span>
                </div>

                {/* Promo code */}
                <div data-ocid="cart.promo_section">
                  {appliedPromo ? (
                    <div className="flex items-center justify-between bg-accent/10 border border-accent/30 rounded-xl px-4 py-3">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-accent" />
                        <div>
                          <p className="text-xs font-body font-semibold text-accent">
                            {appliedPromo.code}
                          </p>
                          <p className="text-xs font-body text-muted-foreground">
                            {appliedPromo.message}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleRemovePromo}
                        className="text-muted-foreground hover:text-destructive transition-colors"
                        aria-label="Remove promo code"
                        data-ocid="cart.promo_remove_button"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <Input
                        placeholder="Promo code"
                        value={promoCode}
                        onChange={(e) =>
                          setPromoCode(e.target.value.toUpperCase())
                        }
                        onKeyDown={(e) =>
                          e.key === "Enter" && handleApplyPromo()
                        }
                        className="flex-1 text-sm uppercase placeholder:normal-case"
                        data-ocid="cart.promo_input"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleApplyPromo}
                        disabled={promoLoading || !promoCode.trim()}
                        className="shrink-0"
                        data-ocid="cart.promo_apply_button"
                      >
                        {promoLoading ? "..." : "Apply"}
                      </Button>
                    </div>
                  )}
                  {promoError && (
                    <p
                      className="text-xs text-destructive mt-1.5 font-body"
                      data-ocid="cart.promo_error"
                    >
                      {promoError}
                    </p>
                  )}
                  <p className="text-xs text-muted-foreground mt-1.5 font-body">
                    Try: NIDRA10 · FLAT5000 · WELCOME15
                  </p>
                </div>

                <Link
                  to="/checkout"
                  className="block"
                  data-ocid="cart.checkout_link"
                >
                  <Button
                    className="w-full h-12 font-display font-semibold text-base"
                    size="lg"
                    data-ocid="cart.checkout_button"
                  >
                    Proceed to Checkout <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>

                <Link
                  to="/products"
                  className="block text-center text-sm font-body text-primary hover:underline"
                  data-ocid="cart.continue_shopping_link"
                >
                  Continue Shopping
                </Link>

                {/* Payment icons */}
                <div className="pt-2 border-t border-border/50">
                  <p className="text-[10px] font-body text-muted-foreground text-center mb-2 uppercase tracking-wider">
                    Secure Payment Via
                  </p>
                  <div className="flex justify-center gap-1.5 flex-wrap">
                    {["UPI", "VISA", "MC", "RuPay", "Amex", "GPay"].map((m) => (
                      <Badge
                        key={m}
                        variant="secondary"
                        className="text-[10px] font-mono px-1.5 py-0.5"
                      >
                        {m}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky bottom bar (mobile only) */}
      <div
        className="fixed bottom-0 left-0 right-0 lg:hidden bg-card border-t border-border shadow-elevated z-40"
        data-ocid="cart.mobile_sticky_bar"
      >
        <div className="container mx-auto px-4 py-3">
          {/* Promo input (mobile collapsed) */}
          <div className="flex items-center justify-between mb-2">
            <div className="flex flex-col">
              <span className="text-xs font-body text-muted-foreground">
                Total amount
              </span>
              <span className="font-display font-bold text-lg text-foreground">
                {formatINR(finalAmount)}
              </span>
              {deliveryFee === 0 && (
                <span className="text-[10px] font-body text-accent">
                  Free delivery included
                </span>
              )}
              {discountAmount > 0 && (
                <span className="text-[10px] font-body text-accent">
                  You save {formatINR(discountAmount)}
                </span>
              )}
            </div>
            <Link to="/checkout" data-ocid="cart.mobile_checkout_link">
              <Button
                className="h-11 px-6 font-display font-semibold"
                data-ocid="cart.mobile_checkout_button"
              >
                Checkout <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
