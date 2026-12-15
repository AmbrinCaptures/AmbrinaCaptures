import Link from "next/link";
import { site } from "@/content/site";
import { Reveal } from "@/components/Reveal";

export function ClosingCta() {
  return (
    <section aria-labelledby="close-title" className="shell py-28 md:py-44">
      <Reveal>
        <p className="meta rec mb-8">Got something in mind?</p>
        <h2 id="close-title" className="display-xl max-w-[14ch]">
          Let&apos;s make something worth <span className="feel font-normal">remembering.</span>
        </h2>
      </Reveal>
      <Reveal className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5" delay={0.1}>
        <Link href="/contact?path=project" className="btn-solid">
          Start a project <span className="arrow" aria-hidden="true">→</span>
        </Link>
        <Link href="/contact?path=session" className="btn-line">
          Book a session
        </Link>
        <a href={`mailto:${site.email}`} className="link-arrow">
          Or just email me at {site.email}
        </a>
      </Reveal>
    </section>
  );
}
