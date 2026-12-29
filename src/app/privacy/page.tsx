import type { Metadata } from "next";
import { site } from "@/content/site";
import { pageMetadata, pageSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

const seo = {
  title: "Privacy Policy",
  description:
    "How AmbrinaCaptures handles the information you send through this website.",
  path: "/privacy",
};

export const metadata: Metadata = pageMetadata(seo);

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={pageSchema({ type: "WebPage", name: seo.title, description: seo.description, path: seo.path, crumbs: [{ name: "Privacy policy", path: seo.path }] })} />
    <article className="shell max-w-3xl pb-28 pt-36 md:pt-48">
      <p className="meta mb-6">Last updated December 2026</p>
      <h1 className="display-lg">Privacy policy</h1>
      <div className="mt-12 space-y-8 text-[1.0625rem] leading-relaxed text-ivory/90">
        <section>
          <h2 className="display-sm mb-3 text-ivory">What this covers</h2>
          <p>
            This policy explains how {site.name}, owned by {site.founder} in Phoenix, Arizona, handles information you share
            through this website.
          </p>
        </section>
        <section>
          <h2 className="display-sm mb-3 text-ivory">Information you send</h2>
          <p>
            When you submit the project inquiry form, I receive the details you enter: your name, organization, email address
            and the information about your project. I use these only to reply to you and to plan and quote the project. I do
            not sell or share them for marketing.
          </p>
        </section>
        <section>
          <h2 className="display-sm mb-3 text-ivory">Services that process it</h2>
          <p>
            The site is hosted by Netlify, inquiry emails are delivered by Resend, and a copy of each inquiry is kept in my
            private booking system, hosted by Cloudflare. They process data on my behalf to run the site, deliver your
            message and help me follow up. Like most websites, the host may keep basic technical logs such as IP address
            and browser type for security.
          </p>
        </section>
        <section>
          <h2 className="display-sm mb-3 text-ivory">Cookies</h2>
          <p>This site does not use advertising or tracking cookies.</p>
        </section>
        <section>
          <h2 className="display-sm mb-3 text-ivory">Your choices</h2>
          <p>
            You can ask me to see, correct or delete the information you sent by emailing{" "}
            <a className="underline underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </section>
      </div>
    </article>
    </>
  );
}
