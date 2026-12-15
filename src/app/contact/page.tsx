import type { Metadata } from "next";
import { site } from "@/content/site";
import { InquiryForm } from "@/components/InquiryForm";
import { LineReveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Start a Project: Hire a Phoenix Sports Videographer",
  description:
    "Tell AmbrinaCaptures about your sports film, campaign, editing or photography project. Based in Phoenix, Arizona and available worldwide.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="shell grid gap-16 pb-28 pt-36 md:grid-cols-12 md:pt-48">
      <div className="md:col-span-4">
        <p className="meta rec mb-6">Start a project</p>
        <h1 className="display-lg">
          <LineReveal lines={["Tell me about", <span key="b" className="feel font-normal">the moment.</span>]} />
        </h1>
        <p className="mt-8 text-ivory/85">
          Share what you have in mind and I&apos;ll reply personally with next steps. Every project is quoted
          individually, so there&apos;s no need to have everything figured out.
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
      </div>
      <div className="md:col-span-7 md:col-start-6">
        <InquiryForm />
      </div>
    </section>
  );
}
