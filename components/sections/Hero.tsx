"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-ink"
      style={{
        backgroundImage:
          "radial-gradient(ellipse at 30% 40%, rgba(220,38,38,0.10), transparent 55%), radial-gradient(ellipse at 80% 80%, rgba(255,255,255,0.04), transparent 60%), linear-gradient(180deg, #000 0%, #050505 50%, #000 100%)",
      }}
    >
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden
      >
        <source src="/hero.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/80" aria-hidden />
      <div
        className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-black"
        aria-hidden
      />

      <div className="relative z-10 flex h-full items-center">
        <div className="container-fluid">
          <div className="max-w-3xl">
            <h1 className="heading-xl text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95]">
              Precision.
              <br />
              Protection.
              <br />
              <span className="text-accent">Pride.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base sm:text-lg text-white/80 leading-relaxed">
              McAllen's trusted destination for firearms, ammunition, and tactical gear.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/#visit" className="btn-primary">
                Visit The Shop
              </Link>
              <a href={site.phoneHref} className="btn-outline">
                <Phone className="h-4 w-4" aria-hidden />
                Call {site.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
