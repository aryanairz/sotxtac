import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about South Texas Tactical — McAllen's family-owned firearms shop serving the Rio Grande Valley.",
};

const values = [
  {
    title: "Integrity",
    description:
      "We do business the right way with honest pricing, straight answers, and zero pressure.",
  },
  {
    title: "Service",
    description:
      "Whether you're a first-time buyer or a seasoned shooter, we take the time to get it right.",
  },
  {
    title: "Community",
    description:
      "We're proud to serve the Rio Grande Valley and support the people who call it home.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About South Texas Tactical"
        subtitle="A family-owned firearms shop built on trust, expertise, and a deep respect for the community we serve."
      />

      <section className="bg-ink-900 py-14 md:py-16 border-t border-white/10">
        <div className="container-fluid grid gap-12 md:grid-cols-2 md:items-stretch">
          <div className="space-y-5 text-base text-white/80 leading-relaxed">
            <p>
              South Texas Tactical was founded with a simple idea: the Rio Grande Valley
              deserves a firearms shop run by people who actually live here, shoot here,
              and care about the customers walking through the door.
            </p>
            <p>
              From day one, we've focused on stocking quality products at fair prices.
              Handguns, rifles, shotguns, ammunition, and tactical gear from the brands
              you already trust. We don't push inventory you don't need or talk down to
              first-time buyers. We treat every customer the way we'd want to be treated.
            </p>
            <p>
              Beyond the counter, we offer FFL transfers, gunsmithing services for
              everything from routine maintenance to specialized modifications, and as
              a licensed NFA dealer we handle suppressors, full-auto, and short-barrel
              rifle transfers. Our 20-lane indoor range is climate-controlled and rated
              for .50 caliber, with automatic target retrieval out to 25 yards. If you
              can't find what you're looking for, ask. Chances are good we can get it.
            </p>
            <p>
              Stop in, meet the team, and see for yourself why so many in McAllen and
              across the Valley have made South Texas Tactical their first call for
              firearms and tactical gear.
            </p>
          </div>

          {/* TODO: Replace this placeholder with a real shop / counter photo. */}
          <div className="relative min-h-[320px] w-full overflow-hidden border border-ink-700 bg-ink-800">
            <Image
              src="/logo-white.png"
              alt=""
              aria-hidden
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-contain p-12 opacity-20"
            />
            <span className="absolute bottom-4 left-4 font-display uppercase tracking-widest text-[10px] text-muted">
              Shop Photo Coming Soon
            </span>
          </div>
        </div>
      </section>

      <section className="bg-ink-900 py-14 md:py-16 border-t border-white/10">
        <div className="container-fluid">
          <h2 className="heading-xl text-4xl sm:text-5xl md:text-6xl leading-tight">
            Our Values
          </h2>

          <div className="mt-8 grid gap-5 grid-cols-1 md:grid-cols-3">
            {values.map(({ title, description }) => (
              <article
                key={title}
                className="flex flex-col bg-ink border-b-2 border-accent p-7 transition-all duration-200 hover:border-b-4 hover:bg-ink-800"
              >
                <h3 className="heading-xl text-xl tracking-wider">{title}</h3>
                <p className="mt-3 text-sm text-muted leading-relaxed">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
