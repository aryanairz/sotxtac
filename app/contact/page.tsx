import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with South Texas Tactical. Visit our McAllen shop, call, or send us a message.",
};

export default function ContactPage() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    site.address.mapsQuery
  )}&output=embed`;

  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="Questions about a firearm, a transfer, or an upcoming LTC class? Reach out — we're happy to help."
      />

      <section className="bg-ink-900 py-20 md:py-24 border-t border-ink-700">
        <div className="container-fluid grid gap-12 md:grid-cols-2 md:items-start">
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

          <div>
            <h2 className="heading-xl text-2xl sm:text-3xl tracking-wider mb-6">
              Send Us A Message
            </h2>
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="bg-ink border-t border-ink-700">
        <div className="container-fluid py-12">
          <div className="aspect-[16/9] sm:aspect-[16/7] w-full border border-ink-700 bg-ink-900">
            <iframe
              title="Map to South Texas Tactical"
              src={mapSrc}
              className="h-full w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
