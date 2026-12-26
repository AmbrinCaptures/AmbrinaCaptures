import Link from "next/link";
import { nav, site } from "@/content/site";
import { servicePages } from "@/content/service-pages";
import { CopyrightYears } from "./CopyrightYears";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-12 lg:col-span-4">
          <p className="display-sm">
            AmbrinaCaptures
          </p>
          <p className="mt-4 max-w-sm text-ivory/85">An independent, woman-owned creative production company.</p>
          <p className="meta mt-5">
            {site.city}, {site.region} · {site.availability}
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3 lg:col-span-2">
          <h2 className="meta mb-4">Explore</h2>
          <ul className="space-y-3">
            <li>
              <Link href="/" className="hover:text-white">
                Home
              </Link>
            </li>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services" className="md:col-span-5 lg:col-span-3">
          <h2 className="meta mb-4">Services</h2>
          <ul className="space-y-3">
            {servicePages.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-white">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4 lg:col-span-3">
          <h2 className="meta mb-4">Contact</h2>
          <ul className="space-y-3">
            <li>
              <a href={`mailto:${site.email}`} className="break-all hover:text-white">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.instagram} className="hover:text-white" rel="noopener noreferrer" target="_blank">
                Instagram {site.instagramHandle}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <Link href="/contact?path=project" className="hover:text-white">
                Start a project
              </Link>
            </li>
            <li>
              <Link href="/contact?path=session" className="hover:text-white">
                Book a session
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="shell flex flex-wrap items-center justify-between gap-4 border-t border-line py-6">
        <p className="meta">
          © <CopyrightYears start={site.copyrightStart} /> {site.name}. Woman-owned.
        </p>
        <Link href="/privacy" className="meta hover:text-ivory">
          Privacy policy
        </Link>
      </div>
    </footer>
  );
}
