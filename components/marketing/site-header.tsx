import Image from "next/image";
import { CouponOffer, CtaButton } from "@/components/marketing/shared";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-brand-gold/15 bg-brand-cream/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-3 py-2 md:px-6 md:py-3">
        <div className="hidden items-center gap-3 md:flex">
          <Image
            src="/ebook/mock-up-ebook-cover.png"
            alt="Capa do Guia Prático de Mesa Posta"
            width={40}
            height={50}
            className="h-10 w-auto object-contain"
          />
          <span className="font-heading text-lg text-brand-sage">Guia Prático de Mesa Posta</span>
        </div>

        {/* Desktop: the offer stays beside the purchase action. */}
        <div className="hidden items-center gap-3 md:flex">
          <CouponOffer compact />
          <CtaButton size="sm">Quero o meu e-book</CtaButton>
        </div>

        {/* Mobile: a compact, tappable coupon stays beside the primary action. */}
        <div className="flex w-full items-center gap-2 md:hidden">
          <CouponOffer compact className="min-w-0 flex-1" />
          <CtaButton size="sm" className="min-h-10 shrink-0 px-3.5">
            Comprar
          </CtaButton>
        </div>
      </div>
    </header>
  );
}
