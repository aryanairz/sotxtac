import type { ReactNode } from "react";

type Props = {
  title: string;
  subtitle?: string;
  children?: ReactNode;
};

export default function PageHero({ title, subtitle, children }: Props) {
  return (
    <section className="relative pt-28 pb-12 md:pt-32 md:pb-16 bg-ink">
      <div className="container-fluid">
        <h1 className="heading-xl text-5xl sm:text-6xl md:text-7xl leading-[0.95]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-6 max-w-2xl text-lg text-white/80 leading-relaxed">
            {subtitle}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
