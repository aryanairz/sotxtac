import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="bg-ink-900 py-14 md:py-16 scroll-mt-16 md:scroll-mt-20">
      <div className="container-fluid">
        <div className="grid gap-10 md:grid-cols-2 md:items-stretch">
          {/* TODO: Replace this placeholder with a real shop interior / counter photo
              (add to /public and swap in a <next/image>). */}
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

          <div>
            <h2 className="heading-xl text-4xl sm:text-5xl md:text-6xl leading-tight">
              Family-Owned.
              <br />
              Locally Operated.
            </h2>
            <div className="mt-6 space-y-5 text-base text-white/80 leading-relaxed max-w-xl">
              <p>
                South Texas Tactical has proudly served the Rio Grande Valley for years,
                offering a wide selection of handguns, rifles, shotguns, and ammunition
                from the brands you trust. Our knowledgeable staff is here to help, whether
                you're buying your first firearm or adding to a lifelong collection.
              </p>
              <p>
                We believe in fair prices, straight talk, and treating every customer like
                a neighbor — because most of them are. Stop in and see why so many in
                McAllen choose us for their firearm and tactical needs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
