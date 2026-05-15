import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram } from "lucide-react";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-ink border-t border-ink-700">
      <div className="container-fluid py-14">
        <div className="grid gap-10 md:grid-cols-2 md:items-start">
          <div>
            <Link
              href="/"
              aria-label="South Texas Tactical home"
              className="inline-block"
            >
              <Image
                src="/logo-white.png"
                alt="South Texas Tactical"
                width={1069}
                height={180}
                className="h-10 w-auto"
              />
            </Link>
            <p className="mt-5 text-sm text-muted leading-relaxed max-w-xs">
              Family-owned firearms shop serving McAllen and the Rio Grande Valley.
            </p>
          </div>

          <div className="md:justify-self-end">
            <h3 className="heading-xl text-sm tracking-widest text-white">
              Follow
            </h3>
            <div className="mt-4 flex items-center gap-4">
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-white hover:text-accent transition-colors"
              >
                <Facebook className="h-6 w-6" />
              </a>
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-white hover:text-accent transition-colors"
              >
                <Instagram className="h-6 w-6" />
              </a>
            </div>
            <address className="mt-6 not-italic text-sm text-muted leading-relaxed">
              {site.address.line1}
              <br />
              {site.address.line2}
              <br />
              <a
                href={site.phoneHref}
                className="hover:text-white transition-colors"
              >
                {site.phone}
              </a>
              <br />
              <a
                href={site.emailHref}
                className="hover:text-white transition-colors"
              >
                {site.email}
              </a>
            </address>
          </div>
        </div>

        <div className="mt-12 border-t border-ink-700 pt-8 space-y-4">
          <p className="text-xs text-muted leading-relaxed max-w-4xl">
            All firearm sales conducted in-store in compliance with federal, state, and
            local laws. Background check required for all purchases. Must be 21+ for
            handguns, 18+ for long guns and ammunition.
          </p>
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} South Texas Tactical. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
