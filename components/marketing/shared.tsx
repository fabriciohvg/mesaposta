import { ArrowRight, BadgePercent, Heart } from "lucide-react";
import { CouponCodeButton } from "@/components/marketing/coupon-code-button";
import { cn } from "@/lib/utils";
import { CHECKOUT_URL, COUPON_CODE, COUPON_DISCOUNT, STRIPE_COLORS } from "@/lib/site";

export function StripeBar() {
  return (
    <div className="flex h-2 w-full" aria-hidden="true">
      {STRIPE_COLORS.map((color, index) => (
        <div key={index} className="flex-1" style={{ backgroundColor: color }} />
      ))}
    </div>
  );
}

export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-block text-xs font-semibold tracking-[0.2em] text-brand-gold uppercase",
        className
      )}
    >
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
  className,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto max-w-2xl text-center", className)}>
      <Eyebrow className={light ? "text-brand-gold-pale" : undefined}>{eyebrow}</Eyebrow>
      <h2
        className={cn(
          "mt-3 font-heading text-3xl text-balance sm:text-4xl",
          light ? "text-brand-cream" : "text-brand-sage"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p className={cn("mt-4 text-base text-pretty", light ? "text-brand-cream/85" : "text-brand-ink-soft")}>
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function Divider({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-3", className)} aria-hidden="true">
      <span className={cn("h-px w-16", light ? "bg-brand-cream/40" : "bg-brand-sage-light/40")} />
      <Heart className={cn("size-4", light ? "text-brand-cream/70" : "text-brand-sage-light")} />
      <span className={cn("h-px w-16", light ? "bg-brand-cream/40" : "bg-brand-sage-light/40")} />
    </div>
  );
}

export function CouponOffer({
  tone = "light",
  compact = false,
  className,
}: {
  tone?: "light" | "dark";
  compact?: boolean;
  className?: string;
}) {
  return (
    <div
      role="note"
      aria-label={`${COUPON_DISCOUNT} com o cupom ${COUPON_CODE}`}
      className={cn(
        "inline-flex items-center rounded-2xl border font-sans",
        compact ? "gap-2 px-2 py-1.5 text-xs" : "gap-3 p-3 text-sm shadow-sm sm:p-4",
        tone === "light" &&
          "border-brand-rose/25 bg-gradient-to-r from-brand-rose-pale/65 to-brand-gold-pale/65 text-brand-ink",
        tone === "dark" && "border-white/25 bg-white/10 text-white",
        className
      )}
    >
      <span
        className={cn(
          "flex shrink-0 items-center justify-center rounded-full",
          compact ? "size-7 max-[374px]:hidden" : "size-10",
          tone === "light" ? "bg-brand-paper/80 text-brand-rose" : "bg-white/10 text-brand-gold-pale"
        )}
      >
        <BadgePercent className={compact ? "size-4" : "size-5"} aria-hidden="true" />
      </span>

      <span className="min-w-0 flex-1 text-left leading-tight">
        <strong className={cn("block font-bold", !compact && "text-base")}>{COUPON_DISCOUNT}</strong>
        {!compact && (
          <span className="mt-1 block text-xs opacity-70">Copie e use no checkout</span>
        )}
      </span>

      <CouponCodeButton code={COUPON_CODE} tone={tone} compact={compact} />
    </div>
  );
}

export function CtaButton({
  children,
  variant = "primary",
  size = "default",
  className,
}: {
  children: React.ReactNode;
  variant?: "primary" | "inverted" | "sage";
  size?: "default" | "sm";
  className?: string;
}) {
  return (
    <a
      href={CHECKOUT_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors",
        size === "default" ? "px-7 py-3.5 text-base" : "px-4 py-2 text-sm",
        variant === "primary" && "bg-brand-rose text-white hover:bg-brand-rose/90",
        variant === "inverted" && "bg-brand-cream text-brand-rose hover:bg-brand-cream/90",
        variant === "sage" && "bg-brand-sage text-brand-cream hover:bg-brand-sage/90",
        className
      )}
    >
      {children}
      <ArrowRight className="size-4" />
    </a>
  );
}
