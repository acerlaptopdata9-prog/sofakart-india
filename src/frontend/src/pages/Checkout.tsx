import AddressForm from "@/components/AddressForm";
import { formatINR } from "@/components/PriceDisplay";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/hooks/useCart";
import { PRODUCTS } from "@/hooks/useProducts";
import type { Address } from "@/types";
import { Link, useRouter } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  CreditCard,
  MapPin,
  Package,
  ShoppingBag,
  Smartphone,
  Truck,
  Wallet,
} from "lucide-react";
import { useEffect, useState } from "react";

type Step = 1 | 2 | 3;

const STEP_LABELS = ["Delivery", "Payment", "Review"];

const UPI_APPS = [
  { id: "googlepay", label: "Google Pay", icon: "G" },
  { id: "phonepe", label: "PhonePe", icon: "P" },
  { id: "paytm_upi", label: "Paytm UPI", icon: "₽" },
  { id: "bhim", label: "BHIM UPI", icon: "B" },
  { id: "other_upi", label: "Other UPI ID", icon: "@" },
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
  "Other Bank",
];

const EMI_OPTIONS = [
  { months: 6, label: "6 months", interest: "No cost EMI", monthlyRate: 0 },
  { months: 9, label: "9 months", interest: "No cost EMI", monthlyRate: 0 },
  { months: 12, label: "12 months", interest: "1.5% p.m.", monthlyRate: 1.5 },
  { months: 18, label: "18 months", interest: "1.75% p.m.", monthlyRate: 1.75 },
  { months: 24, label: "24 months", interest: "2% p.m.", monthlyRate: 2.0 },
];

const WALLET_OPTIONS = [
  { id: "paytm", label: "Paytm Wallet" },
  { id: "amazonpay", label: "Amazon Pay" },
  { id: "mobikwik", label: "MobiKwik" },
  { id: "freecharge", label: "Freecharge" },
];

const PAYMENT_METHODS = [
  {
    id: "upi",
    label: "UPI",
    desc: "Google Pay, PhonePe, Paytm, BHIM",
    icon: <Smartphone className="h-5 w-5" />,
  },
  {
    id: "card",
    label: "Credit / Debit Card",
    desc: "Visa, Mastercard, RuPay, Amex",
    icon: <CreditCard className="h-5 w-5" />,
  },
  {
    id: "netbanking",
    label: "Net Banking",
    desc: "All major Indian banks",
    icon: <Building2 className="h-5 w-5" />,
  },
  {
    id: "emi",
    label: "EMI",
    desc: "No-cost EMI on 6 & 9 months",
    icon: <CreditCard className="h-5 w-5" />,
  },
  {
    id: "wallet",
    label: "Wallets",
    desc: "Paytm, Amazon Pay, MobiKwik",
    icon: <Wallet className="h-5 w-5" />,
  },
  {
    id: "cod",
    label: "Cash on Delivery",
    desc: "Pay when your sofa arrives",
    icon: <Package className="h-5 w-5" />,
  },
];

function StepIndicator({ currentStep }: { currentStep: Step }) {
  return (
    <div
      className="flex items-center gap-0"
      data-ocid="checkout.step_indicator"
    >
      {STEP_LABELS.map((label, idx) => {
        const stepNum = (idx + 1) as Step;
        const isCompleted = currentStep > stepNum;
        const isActive = currentStep === stepNum;
        return (
          <div key={label} className="flex items-center">
            <div className="flex flex-col items-center gap-1">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-smooth ${
                  isCompleted
                    ? "bg-accent text-accent-foreground"
                    : isActive
                      ? "bg-primary text-primary-foreground shadow-elevated"
                      : "bg-muted text-muted-foreground"
                }`}
                data-ocid={`checkout.step_${stepNum}`}
              >
                {isCompleted ? <Check className="h-3.5 w-3.5" /> : stepNum}
              </div>
              <span
                className={`text-xs font-body whitespace-nowrap ${isActive ? "text-foreground font-semibold" : "text-muted-foreground"}`}
              >
                {label}
              </span>
            </div>
            {idx < STEP_LABELS.length - 1 && (
              <div
                className={`w-12 sm:w-20 h-px mx-2 mb-4 transition-smooth ${currentStep > stepNum ? "bg-accent" : "bg-border"}`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

function OrderSidebar({
  items,
  totalAmount,
  deliveryFee,
  finalAmount,
}: {
  items: ReturnType<typeof useCart>["items"];
  totalAmount: number;
  deliveryFee: number;
  finalAmount: number;
}) {
  return (
    <div className="bg-card rounded-2xl shadow-card border border-border/50 sticky top-28 overflow-hidden">
      <div className="px-5 py-4 border-b border-border/50 bg-muted/30">
        <h3 className="font-display font-semibold text-base text-foreground flex items-center gap-2">
          <ShoppingBag className="h-4 w-4 text-primary" />
          Order Summary
        </h3>
      </div>
      <div className="p-5">
        <div className="flex flex-col gap-3 max-h-56 overflow-y-auto mb-4">
          {items.map((item, idx) => {
            const product = item.product;
            if (!product) return null;
            return (
              <div
                key={`${item.productId}-${item.color ?? "default"}-${idx}`}
                className="flex gap-3 items-center"
              >
                <div className="w-12 h-12 rounded-xl overflow-hidden bg-muted shrink-0 border border-border/50">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        "/assets/images/placeholder.svg";
                    }}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-body font-semibold text-foreground line-clamp-1">
                    {product.name}
                  </p>
                  <p className="text-xs font-body text-muted-foreground">
                    Qty: {item.quantity}
                    {item.color ? ` · ${item.color}` : ""}
                  </p>
                </div>
                <p className="text-xs font-body font-bold text-foreground shrink-0">
                  {formatINR(product.price * item.quantity)}
                </p>
              </div>
            );
          })}
        </div>
        <Separator className="mb-3" />
        <div className="flex flex-col gap-2 text-sm font-body">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-semibold">{formatINR(totalAmount)}</span>
          </div>
          <div className="flex justify-between">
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
          <Separator />
          <div className="flex justify-between font-bold text-base">
            <span className="font-display">Total</span>
            <span className="font-display">{formatINR(finalAmount)}</span>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-border/50 flex items-center gap-2 text-xs font-body text-muted-foreground">
          <Truck className="h-3.5 w-3.5 text-accent" />
          <span>Estimated delivery: 7–14 working days</span>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalAmount, clearCart } = useCart(PRODUCTS);
  const [step, setStep] = useState<Step>(1);
  const [savedAddress, setSavedAddress] = useState<Omit<
    Address,
    "id" | "isDefault"
  > | null>(null);
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [selectedUpiApp, setSelectedUpiApp] = useState("googlepay");
  const [selectedBank, setSelectedBank] = useState("");
  const [selectedEmiMonths, setSelectedEmiMonths] = useState(6);
  const [selectedWallet, setSelectedWallet] = useState("paytm");
  const [orderId] = useState(`NL${Date.now().toString().slice(-8)}`);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [animateCheck, setAnimateCheck] = useState(false);

  const deliveryFee = totalAmount >= 50000 ? 0 : 999;
  const finalAmount = totalAmount + deliveryFee;

  const estimatedDelivery = (() => {
    const d = new Date();
    d.setDate(d.getDate() + 10);
    return d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  })();

  const handleAddressSubmit = (data: Omit<Address, "id" | "isDefault">) => {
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
    switch (paymentMethod) {
      case "upi":
        return UPI_APPS.find((a) => a.id === selectedUpiApp)?.label ?? "UPI";
      case "card":
        return "Credit / Debit Card";
      case "netbanking":
        return selectedBank ? `Net Banking – ${selectedBank}` : "Net Banking";
      case "emi":
        return `EMI – ${selectedEmiMonths} months`;
      case "wallet":
        return (
          WALLET_OPTIONS.find((w) => w.id === selectedWallet)?.label ?? "Wallet"
        );
      case "cod":
        return "Cash on Delivery";
      default:
        return paymentMethod;
    }
  };

  // Redirect if cart is empty and not confirmed
  useEffect(() => {
    if (items.length === 0 && !orderConfirmed) {
      router.navigate({ to: "/cart" });
    }
  }, [items.length, orderConfirmed, router]);

  if (orderConfirmed) {
    return (
      <div
        className="min-h-[80vh] flex items-center justify-center px-4"
        data-ocid="checkout.confirmation"
      >
        <div className="max-w-md w-full text-center py-12">
          {/* Animated check circle */}
          <div
            className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 transition-all duration-700 ${
              animateCheck
                ? "bg-accent/20 scale-100"
                : "bg-muted scale-75 opacity-0"
            }`}
          >
            <div
              className={`w-16 h-16 rounded-full bg-accent flex items-center justify-center transition-all duration-500 delay-200 ${
                animateCheck ? "scale-100 opacity-100" : "scale-50 opacity-0"
              }`}
            >
              <Check className="h-8 w-8 text-accent-foreground" />
            </div>
          </div>

          <div
            className={`transition-all duration-500 delay-300 ${animateCheck ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            <Badge variant="secondary" className="mb-3 font-body text-xs">
              Order Confirmed
            </Badge>
            <h1 className="font-display font-bold text-3xl text-foreground mb-2">
              Thank you!
            </h1>
            <p className="font-body text-muted-foreground mb-1">
              Your order has been placed successfully.
            </p>
            <p className="font-body text-sm text-muted-foreground mb-6">
              Order ID:{" "}
              <strong className="font-mono text-foreground">{orderId}</strong>
            </p>

            <div className="bg-card rounded-2xl border border-border/50 shadow-card p-5 text-left mb-6 space-y-3">
              <div className="flex items-start gap-3">
                <Truck className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-body text-muted-foreground uppercase tracking-wider">
                    Estimated Delivery
                  </p>
                  <p className="font-body font-semibold text-sm text-foreground">
                    {estimatedDelivery}
                  </p>
                </div>
              </div>
              {savedAddress && (
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-body text-muted-foreground uppercase tracking-wider">
                      Delivery Address
                    </p>
                    <p className="font-body font-semibold text-sm text-foreground">
                      {savedAddress.fullName}
                    </p>
                    <p className="font-body text-xs text-muted-foreground">
                      {savedAddress.line1}, {savedAddress.city},{" "}
                      {savedAddress.state}
                    </p>
                  </div>
                </div>
              )}
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-body text-muted-foreground uppercase tracking-wider">
                    Payment
                  </p>
                  <p className="font-body font-semibold text-sm text-foreground">
                    {getPaymentLabel()}
                  </p>
                  <p className="font-body text-xs text-muted-foreground">
                    {formatINR(finalAmount)} paid
                  </p>
                </div>
              </div>
            </div>

            <p className="text-xs font-body text-muted-foreground mb-6">
              You will receive an SMS and WhatsApp confirmation on your
              registered mobile number.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/orders" data-ocid="checkout.track_order_link">
                <Button
                  className="w-full sm:w-auto"
                  data-ocid="checkout.track_order_button"
                >
                  Track Order
                </Button>
              </Link>
              <Link to="/products" data-ocid="checkout.continue_link">
                <Button
                  variant="outline"
                  className="w-full sm:w-auto"
                  data-ocid="checkout.continue_button"
                >
                  Continue Shopping
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-16 lg:pb-0" data-ocid="checkout.page">
      {/* Header strip */}
      <div className="bg-muted/40 border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <Link
            to="/cart"
            className="inline-flex items-center gap-1 text-sm font-body text-muted-foreground hover:text-foreground transition-colors"
            data-ocid="checkout.back_link"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Cart
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 max-w-5xl">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-display font-bold text-2xl text-foreground">
            Checkout
          </h1>
          <StepIndicator currentStep={step} />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left: Steps */}
          <div className="lg:col-span-2 space-y-4">
            {/* Step 1: Delivery Address */}
            {step === 1 && (
              <div
                className="bg-card rounded-2xl border border-border/50 shadow-card overflow-hidden"
                data-ocid="checkout.delivery_step"
              >
                <div className="px-6 py-4 border-b border-border/50 bg-muted/30 flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                    1
                  </div>
                  <h2 className="font-display font-semibold text-lg text-foreground">
                    Delivery Address
                  </h2>
                </div>
                <div className="p-6">
                  <AddressForm
                    onSubmit={handleAddressSubmit}
                    submitLabel="Continue to Payment"
                    defaultValues={savedAddress ?? undefined}
                  />
                </div>
              </div>
            )}

            {/* Completed Step 1 summary */}
            {step > 1 && savedAddress && (
              <div
                className="bg-card rounded-2xl border border-border/50 shadow-card overflow-hidden"
                data-ocid="checkout.address_summary"
              >
                <div className="px-6 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-full bg-accent text-accent-foreground flex items-center justify-center">
                      <Check className="h-3.5 w-3.5" />
                    </div>
                    <div>
                      <p className="text-xs font-body text-muted-foreground uppercase tracking-wider">
                        Delivering to
                      </p>
                      <p className="font-body font-semibold text-sm text-foreground">
                        {savedAddress.fullName}
                      </p>
                      <p className="font-body text-xs text-muted-foreground">
                        {savedAddress.line1}, {savedAddress.city},{" "}
                        {savedAddress.state} – {savedAddress.pincode}
                      </p>
                    </div>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setStep(1)}
                    className="text-primary text-xs shrink-0"
                    data-ocid="checkout.edit_address_button"
                  >
                    Edit
                  </Button>
                </div>
              </div>
            )}

            {/* Step 2: Payment */}
            {step === 2 && (
              <div
                className="bg-card rounded-2xl border border-border/50 shadow-card overflow-hidden"
                data-ocid="checkout.payment_step"
              >
                <div className="px-6 py-4 border-b border-border/50 bg-muted/30 flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                    2
                  </div>
                  <h2 className="font-display font-semibold text-lg text-foreground">
                    Payment Method
                  </h2>
                </div>
                <div className="p-6 space-y-4">
                  <RadioGroup
                    value={paymentMethod}
                    onValueChange={setPaymentMethod}
                    className="space-y-2"
                    data-ocid="checkout.payment_methods"
                  >
                    {PAYMENT_METHODS.map((method) => (
                      <div key={method.id}>
                        <button
                          type="button"
                          className={`flex items-center gap-3 p-4 rounded-xl border transition-smooth cursor-pointer w-full text-left ${
                            paymentMethod === method.id
                              ? "border-primary bg-primary/5 shadow-subtle"
                              : "border-border hover:border-primary/50 hover:bg-muted/30"
                          }`}
                          onClick={() => setPaymentMethod(method.id)}
                          data-ocid={`checkout.payment_option.${method.id}`}
                        >
                          <RadioGroupItem value={method.id} id={method.id} />
                          <span
                            className={`shrink-0 ${paymentMethod === method.id ? "text-primary" : "text-muted-foreground"}`}
                          >
                            {method.icon}
                          </span>
                          <Label
                            htmlFor={method.id}
                            className="flex-1 cursor-pointer"
                          >
                            <span className="font-body font-semibold text-sm text-foreground block">
                              {method.label}
                            </span>
                            <span className="text-xs font-body text-muted-foreground">
                              {method.desc}
                            </span>
                          </Label>
                          {method.id === "upi" && (
                            <Badge
                              variant="secondary"
                              className="text-[10px] shrink-0"
                            >
                              Popular
                            </Badge>
                          )}
                          {method.id === "cod" && (
                            <Badge
                              variant="outline"
                              className="text-[10px] shrink-0"
                            >
                              +₹50 fee
                            </Badge>
                          )}
                        </button>

                        {/* UPI sub-options */}
                        {paymentMethod === "upi" && method.id === "upi" && (
                          <div
                            className="mt-2 ml-4 grid grid-cols-2 sm:grid-cols-3 gap-2"
                            data-ocid="checkout.upi_apps"
                          >
                            {UPI_APPS.map((app) => (
                              <button
                                key={app.id}
                                type="button"
                                className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-sm font-body transition-smooth ${
                                  selectedUpiApp === app.id
                                    ? "border-primary bg-primary/5 text-foreground font-semibold"
                                    : "border-border text-muted-foreground hover:border-primary/40"
                                }`}
                                onClick={() => setSelectedUpiApp(app.id)}
                                data-ocid={`checkout.upi_app.${app.id}`}
                              >
                                <span className="w-6 h-6 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">
                                  {app.icon}
                                </span>
                                <span className="text-xs">{app.label}</span>
                              </button>
                            ))}
                          </div>
                        )}

                        {/* Net banking bank select */}
                        {paymentMethod === "netbanking" &&
                          method.id === "netbanking" && (
                            <div
                              className="mt-2 ml-4"
                              data-ocid="checkout.netbanking_bank"
                            >
                              <Select
                                value={selectedBank}
                                onValueChange={setSelectedBank}
                              >
                                <SelectTrigger data-ocid="checkout.bank_select">
                                  <SelectValue placeholder="Select your bank" />
                                </SelectTrigger>
                                <SelectContent>
                                  {NET_BANKING_BANKS.map((bank) => (
                                    <SelectItem key={bank} value={bank}>
                                      {bank}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                          )}

                        {/* EMI options */}
                        {paymentMethod === "emi" && method.id === "emi" && (
                          <div
                            className="mt-2 ml-4 grid grid-cols-2 sm:grid-cols-3 gap-2"
                            data-ocid="checkout.emi_options"
                          >
                            {EMI_OPTIONS.map((opt) => {
                              const monthly =
                                opt.monthlyRate === 0
                                  ? Math.round(finalAmount / opt.months)
                                  : Math.round(
                                      (finalAmount *
                                        (1 +
                                          (opt.monthlyRate / 100) *
                                            opt.months)) /
                                        opt.months,
                                    );
                              return (
                                <button
                                  key={opt.months}
                                  type="button"
                                  className={`flex flex-col px-3 py-2.5 rounded-xl border text-left transition-smooth ${
                                    selectedEmiMonths === opt.months
                                      ? "border-primary bg-primary/5"
                                      : "border-border hover:border-primary/40"
                                  }`}
                                  onClick={() =>
                                    setSelectedEmiMonths(opt.months)
                                  }
                                  data-ocid={`checkout.emi_option.${opt.months}`}
                                >
                                  <span className="text-xs font-body font-semibold text-foreground">
                                    {opt.label}
                                  </span>
                                  <span className="text-xs font-body text-muted-foreground">
                                    {formatINR(monthly)}/mo
                                  </span>
                                  <span
                                    className={`text-[10px] font-body ${opt.monthlyRate === 0 ? "text-accent" : "text-muted-foreground"}`}
                                  >
                                    {opt.interest}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {/* Wallet options */}
                        {paymentMethod === "wallet" &&
                          method.id === "wallet" && (
                            <div
                              className="mt-2 ml-4 grid grid-cols-2 gap-2"
                              data-ocid="checkout.wallet_options"
                            >
                              {WALLET_OPTIONS.map((wallet) => (
                                <button
                                  key={wallet.id}
                                  type="button"
                                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-sm font-body transition-smooth ${
                                    selectedWallet === wallet.id
                                      ? "border-primary bg-primary/5 text-foreground font-semibold"
                                      : "border-border text-muted-foreground hover:border-primary/40"
                                  }`}
                                  onClick={() => setSelectedWallet(wallet.id)}
                                  data-ocid={`checkout.wallet_option.${wallet.id}`}
                                >
                                  <Wallet className="h-3.5 w-3.5" />
                                  <span className="text-xs">
                                    {wallet.label}
                                  </span>
                                </button>
                              ))}
                            </div>
                          )}
                      </div>
                    ))}
                  </RadioGroup>

                  <Button
                    type="button"
                    className="w-full h-12 font-display font-semibold text-base mt-2"
                    size="lg"
                    onClick={handleContinueToReview}
                    data-ocid="checkout.continue_to_review_button"
                  >
                    Review Order <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {/* Completed Step 2 summary */}
            {step === 3 && (
              <div
                className="bg-card rounded-2xl border border-border/50 shadow-card overflow-hidden"
                data-ocid="checkout.payment_summary"
              >
                <div className="px-6 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-full bg-accent text-accent-foreground flex items-center justify-center">
                      <Check className="h-3.5 w-3.5" />
                    </div>
                    <div>
                      <p className="text-xs font-body text-muted-foreground uppercase tracking-wider">
                        Payment via
                      </p>
                      <p className="font-body font-semibold text-sm text-foreground">
                        {getPaymentLabel()}
                      </p>
                    </div>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setStep(2)}
                    className="text-primary text-xs"
                    data-ocid="checkout.edit_payment_button"
                  >
                    Edit
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: Review */}
            {step === 3 && (
              <div
                className="bg-card rounded-2xl border border-border/50 shadow-card overflow-hidden"
                data-ocid="checkout.review_step"
              >
                <div className="px-6 py-4 border-b border-border/50 bg-muted/30 flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                    3
                  </div>
                  <h2 className="font-display font-semibold text-lg text-foreground">
                    Review & Place Order
                  </h2>
                </div>
                <div className="p-6 space-y-5">
                  {/* Items review */}
                  <div>
                    <p className="text-xs font-body text-muted-foreground uppercase tracking-wider mb-3">
                      Your Items ({items.length})
                    </p>
                    <div className="space-y-3">
                      {items.map((item, idx) => {
                        const product = item.product;
                        if (!product) return null;
                        return (
                          <div
                            key={`${item.productId}-${item.color ?? "default"}-${idx}`}
                            className="flex gap-3 items-center bg-muted/30 rounded-xl p-3"
                            data-ocid={`checkout.review_item.${idx + 1}`}
                          >
                            <div className="w-14 h-14 rounded-xl overflow-hidden bg-muted shrink-0">
                              <img
                                src={product.images[0]}
                                alt={product.name}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  (e.target as HTMLImageElement).src =
                                    "/assets/images/placeholder.svg";
                                }}
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-body font-semibold text-foreground line-clamp-1">
                                {product.name}
                              </p>
                              <p className="text-xs font-body text-muted-foreground">
                                Qty: {item.quantity}
                                {item.color ? ` · ${item.color}` : ""}
                                {" · "}
                                {product.material}
                              </p>
                            </div>
                            <p className="text-sm font-body font-bold text-foreground shrink-0">
                              {formatINR(product.price * item.quantity)}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <Separator />

                  {/* Address + Payment review */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    {savedAddress && (
                      <div className="bg-muted/30 rounded-xl p-4">
                        <p className="text-xs font-body text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-1">
                          <MapPin className="h-3 w-3" /> Delivery Address
                        </p>
                        <p className="font-body font-semibold text-sm text-foreground">
                          {savedAddress.fullName}
                        </p>
                        <p className="font-body text-xs text-muted-foreground leading-relaxed">
                          {savedAddress.line1}
                          {savedAddress.line2 ? `, ${savedAddress.line2}` : ""}
                          <br />
                          {savedAddress.city}, {savedAddress.state} –{" "}
                          {savedAddress.pincode}
                          <br />
                          +91 {savedAddress.phone}
                        </p>
                      </div>
                    )}
                    <div className="bg-muted/30 rounded-xl p-4">
                      <p className="text-xs font-body text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-1">
                        <CreditCard className="h-3 w-3" /> Payment
                      </p>
                      <p className="font-body font-semibold text-sm text-foreground">
                        {getPaymentLabel()}
                      </p>
                      <p className="font-body text-xs text-muted-foreground mt-1">
                        Total: {formatINR(finalAmount)}
                        {paymentMethod === "cod" && " + ₹50 COD fee"}
                      </p>
                      <div className="mt-2 flex items-center gap-1 text-xs font-body text-accent">
                        <Truck className="h-3 w-3" />
                        <span>Est. delivery: {estimatedDelivery}</span>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Total breakdown */}
                  <div className="flex flex-col gap-2 text-sm font-body">
                    <div className="flex justify-between text-foreground">
                      <span className="text-muted-foreground">Subtotal</span>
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
                    {paymentMethod === "cod" && (
                      <div className="flex justify-between text-foreground">
                        <span className="text-muted-foreground">COD Fee</span>
                        <span className="font-semibold">{formatINR(50)}</span>
                      </div>
                    )}
                    <Separator />
                    <div className="flex justify-between font-bold text-lg">
                      <span className="font-display">Total Payable</span>
                      <span className="font-display">
                        {formatINR(
                          finalAmount + (paymentMethod === "cod" ? 50 : 0),
                        )}
                      </span>
                    </div>
                  </div>

                  <Button
                    type="button"
                    className="w-full h-14 font-display font-bold text-base"
                    size="lg"
                    onClick={handlePlaceOrder}
                    disabled={isPlacingOrder}
                    data-ocid="checkout.place_order_button"
                  >
                    {isPlacingOrder ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-primary-foreground/40 border-t-primary-foreground rounded-full animate-spin" />
                        Placing Order...
                      </span>
                    ) : (
                      <>
                        Place Order ·{" "}
                        {formatINR(
                          finalAmount + (paymentMethod === "cod" ? 50 : 0),
                        )}
                      </>
                    )}
                  </Button>

                  <p className="text-xs font-body text-muted-foreground text-center">
                    By placing your order, you agree to our{" "}
                    <span className="underline cursor-pointer">
                      Terms of Service
                    </span>{" "}
                    and{" "}
                    <span className="underline cursor-pointer">
                      Privacy Policy
                    </span>
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Order summary sidebar */}
          <div
            className="lg:col-span-1 hidden lg:block"
            data-ocid="checkout.order_summary"
          >
            <OrderSidebar
              items={items}
              totalAmount={totalAmount}
              deliveryFee={deliveryFee}
              finalAmount={finalAmount}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
