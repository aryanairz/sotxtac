import Image from "next/image";

type Service = {
  number: string;
  title: string;
  description: string;
};

const featured: Service = {
  number: "01",
  title: "Firearm Sales",
  description: "Handguns, rifles, shotguns, and ammunition from trusted brands.",
};

const services: Service[] = [
  {
    number: "02",
    title: "Indoor Shooting Range",
    description:
      "20-lane climate-controlled range with automatic target retrieval, rated for .50 caliber.",
  },
  {
    number: "03",
    title: "Gunsmithing",
    description:
      "Repairs, modifications, and maintenance by experienced gunsmiths.",
  },
  {
    number: "04",
    title: "FFL Transfers",
    description:
      "Online firearm purchases delivered to our shop for legal transfer.",
  },
  {
    number: "05",
    title: "NFA / Class 3",
    description:
      "Licensed dealer for suppressors, full-auto, and short-barrel rifles.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="bg-ink-900 py-14 md:py-16 border-t border-white/10 scroll-mt-16 md:scroll-mt-20"
    >
      <div className="container-fluid">
        <h2 className="heading-xl text-4xl sm:text-5xl md:text-6xl leading-tight">
          Services
        </h2>

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Featured */}
          <article className="lg:col-span-7 relative aspect-[4/5] sm:aspect-[3/4] lg:aspect-auto lg:min-h-[460px] overflow-hidden bg-ink-800 border border-ink-700">
            <Image
              src="/services-firearm-sales.jpg"
              alt=""
              aria-hidden
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover"
              priority={false}
            />
            <div
              className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black via-black/85 to-transparent"
              aria-hidden
            />

            <div className="relative h-full flex flex-col justify-end p-8 sm:p-10 md:p-12">
              <span className="font-display font-semibold text-accent tracking-wider text-sm sm:text-base">
                {featured.number}
              </span>
              <h3 className="mt-3 heading-xl text-4xl sm:text-5xl md:text-6xl leading-[0.95]">
                {featured.title}
              </h3>
              <p className="mt-5 max-w-md text-[15px] sm:text-base text-white/85 leading-relaxed">
                {featured.description}
              </p>
            </div>
          </article>

          {/* List */}
          <ul className="lg:col-span-5 flex flex-col">
            {services.map((s) => (
              <li key={s.number} className="group relative py-7">
                <span
                  aria-hidden
                  className="absolute top-0 left-0 h-px w-12 bg-accent transition-all duration-200 ease-out group-hover:h-0.5 group-hover:w-28"
                />
                <div className="flex items-baseline gap-4">
                  <span className="font-display font-semibold text-accent tracking-wider text-sm">
                    {s.number}
                  </span>
                  <h3 className="font-display uppercase tracking-wider text-xl sm:text-2xl text-white group-hover:text-white">
                    {s.title}
                  </h3>
                </div>
                <p className="mt-3 max-w-[400px] text-[15px] text-muted leading-relaxed group-hover:text-white/85 transition-colors duration-200 pl-[2.4rem]">
                  {s.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
