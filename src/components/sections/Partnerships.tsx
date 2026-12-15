import Link from "next/link";
import { partnerships } from "@/content/capabilities";
import { Reveal } from "@/components/Reveal";

export function Partnerships() {
  return (
    <section aria-labelledby="partners-title" className="bg-surface">
      <div className="shell grid gap-14 py-24 md:grid-cols-12 md:py-32">
        <Reveal className="md:col-span-5">
          <p className="meta rec mb-5">Creative partnerships</p>
          <h2 id="partners-title" className="display-md">
            For teams that need a creative partner they can count on.
          </h2>
          <p className="mt-6 max-w-md text-ivory/85">
            For marketing departments, agencies and athletic programs, I can come in for a single campaign or a whole season.
            You work directly with me: one point of contact, one visual voice, and work delivered when the schedule says it will be.
          </p>
          <Link href="/contact?path=project" className="btn-solid mt-8">
            Discuss a partnership <span className="arrow" aria-hidden="true">→</span>
          </Link>
        </Reveal>
        <ul className="md:col-span-6 md:col-start-7">
          {partnerships.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.05} className="border-b border-line py-6 first:border-t">
              <p className="display-sm text-[1.4rem]">{p.title}</p>
              <p className="mt-2 text-mute">{p.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
