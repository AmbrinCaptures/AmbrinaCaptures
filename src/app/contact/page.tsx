import type { Metadata } from "next";
import { site } from "@/content/site";
import { InquiryForm } from "@/components/InquiryForm";
import { BookingStepsCompact } from "@/components/sections/BookingSteps";
import { LineReveal } from "@/components/Reveal";
import { pageMetadata, pageSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

const seo = {
  title: "Start a Project or Book a Session in Phoenix",
  description:
    "Planning a sports film, brand video, event or photo session? Start a project or book a session with me. Based in Phoenix, Arizona and available to travel.",
  path: "/contact",
};

export const metadata: Metadata = pageMetadata(seo);

export default function ContactPage() {
  return (
    <>
      <JsonLd data={pageSchema({ type: "ContactPage", name: seo.title, description: seo.description, path: seo.path, crumbs: [{ name: "Contact", path: seo.path }] })} />
    <section className="shell grid gap-16 pb-28 pt-36 md:grid-cols-12 md:pt-48">
      <div className="md:col-span-4">
        <p className="meta rec mb-6">Start a project · Book a session</p>
        <h1 className="display-lg">
          <LineReveal lines={["Tell me about", <span key="b" className="feel font-normal">the moment.</span>]} />
        </h1>
        <p className="mt-8 text-ivory/85">
          Brands, teams and organizations can start a project. Families, athletes and portrait clients can book a session.
          Either way, answer a few quick questions and I&apos;ll reply personally. No need to have everything figured out.
        </p>
        <dl className="mt-12 space-y-6 text-sm">
          <div>
            <dt className="meta">Email</dt>
            <dd className="mt-1">
              <a className="underline underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a>
            </dd>
          </div>
          <div>
            <dt className="meta">Instagram</dt>
            <dd className="mt-1">
              <a className="underline underline-offset-4" href={site.instagram} target="_blank" rel="noopener noreferrer">
                {site.instagramHandle}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </dd>
          </div>
          <div>
            <dt className="meta">Based in</dt>
            <dd className="mt-1">Phoenix, Arizona. Available worldwide.</dd>
          </div>
        </dl>
        <BookingStepsCompact />
      </div>
      <div className="md:col-span-7 md:col-start-6">
        <InquiryForm />
      </div>
    </section>
    </>
  );
}
