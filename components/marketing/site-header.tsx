"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { CtaButton } from "@/components/marketing/shared";
import { cn } from "@/lib/utils";

const HEADER_HEIGHT_PX = 64;

export function SiteHeader() {
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => setPastHero(!entry.isIntersecting),
      { rootMargin: `-${HEADER_HEIGHT_PX}px 0px 0px 0px` }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-gold/15 bg-brand-cream/90 backdrop-blur">
      <div className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <div
          className={cn(
            "flex items-center gap-3 transition-opacity duration-300",
            pastHero && "max-md:pointer-events-none max-md:opacity-0"
          )}
        >
          <Image
            src="/ebook/mock-up-ebook-cover.png"
            alt="Capa do Guia Prático de Mesa Posta"
            width={40}
            height={50}
            className="h-10 w-auto object-contain"
          />
          <span className="font-heading text-lg text-brand-sage">Guia Prático de Mesa Posta</span>
        </div>

        {/* Desktop: always visible on the right */}
        <CtaButton size="sm" className="max-md:hidden">
          Quero o meu e-book
        </CtaButton>

        {/* Mobile: fades in once the hero is scrolled past */}
        <div
          className={cn(
            "absolute inset-0 flex items-center justify-center transition-opacity duration-300 md:hidden",
            !pastHero && "pointer-events-none opacity-0"
          )}
        >
          <CtaButton size="sm">Quero o meu e-book</CtaButton>
        </div>
      </div>
    </header>
  );
}
