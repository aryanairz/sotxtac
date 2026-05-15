import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { site } from "@/lib/site";

export default function Visit() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    site.address.mapsQuery
  )}&output=embed`;

  return (
    <section
      id="visit"
      className="bg-ink py-14 md:py-16 border-t border-white/10 scroll-mt-16 md:scroll-mt-20"
    >
      <div className="container-fluid">
        <h2 className="heading-xl text-4xl sm:text-5xl md:text-6xl leading-tight">
          Visit The Shop
        </h2>

        <div className="mt-8 grid gap-10 md:grid-cols-2 md:items-start">
          <div className="space-y-8">
            <div className="flex gap-4">
              <MapPin className="h-6 w-6 text-accent flex-shrink-0 mt-1" aria-hidden />
              <div>
                <h3 className="heading-xl text-sm tracking-widest">Address</h3>
                <address className="not-italic mt-2 text-base text-white/85 leading-relaxed">
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                </address>
              </div>
            </div>

            <div className="flex gap-4">
              <Phone className="h-6 w-6 text-accent flex-shrink-0 mt-1" aria-hidden />
              <div>
                <h3 className="heading-xl text-sm tracking-widest">Phone</h3>
                <a
                  href={site.phoneHref}
                  className="mt-2 inline-block text-base text-white/85 hover:text-white"
                >
                  {site.phone}
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <Mail className="h-6 w-6 text-accent flex-shrink-0 mt-1" aria-hidden />
              <div>
                <h3 className="heading-xl text-sm tracking-widest">Email</h3>
                <a
                  href={site.emailHref}
                  className="mt-2 inline-block text-base text-white/85 hover:text-white break-all"
                >
                  {site.email}
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <Clock className="h-6 w-6 text-accent flex-shrink-0 mt-1" aria-hidden />
              <div>
                <h3 className="heading-xl text-sm tracking-widest">Hours</h3>
                <dl className="mt-2 space-y-1">
                  {site.hours.map((h) => (
                    <div key={h.day} className="flex gap-4 text-base text-white/85">
                      <dt className="w-28 text-muted">{h.day}</dt>
                      <dd>{h.hours}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          <div className="aspect-[4/3] w-full border border-ink-700 bg-ink-900 md:-mt-8">
            <iframe
              title="Map to South Texas Tactical"
              src={mapSrc}
              className="h-full w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
