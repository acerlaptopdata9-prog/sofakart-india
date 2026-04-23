interface PriceDisplayProps {
  amount: number;
  originalAmount?: number;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  showDiscount?: boolean;
}

const sizeMap = {
  sm: { price: "text-sm", original: "text-xs", discount: "text-[10px]" },
  md: { price: "text-base", original: "text-xs", discount: "text-xs" },
  lg: { price: "text-xl", original: "text-sm", discount: "text-xs" },
  xl: { price: "text-3xl", original: "text-base", discount: "text-sm" },
};

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function PriceDisplay({
  amount,
  originalAmount,
  size = "md",
  className = "",
  showDiscount = true,
}: PriceDisplayProps) {
  const styles = sizeMap[size];
  const discount =
    originalAmount && showDiscount
      ? Math.round(((originalAmount - amount) / originalAmount) * 100)
      : 0;

  return (
    <div className={`flex items-baseline gap-2 flex-wrap ${className}`}>
      <span
        className={`font-display font-bold text-foreground ${styles.price}`}
      >
        {formatINR(amount)}
      </span>
      {originalAmount && originalAmount > amount && (
        <span
          className={`font-body text-muted-foreground line-through ${styles.original}`}
        >
          {formatINR(originalAmount)}
        </span>
      )}
      {discount >= 5 && (
        <span
          className={`font-body text-accent font-semibold ${styles.discount}`}
        >
          {discount}% off
        </span>
      )}
    </div>
  );
}
