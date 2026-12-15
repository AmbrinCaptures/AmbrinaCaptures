import Link from "next/link";
import { capabilities } from "@/content/capabilities";
import { Reveal } from "@/components/Reveal";

/** Four capabilities as an editorial index, outcomes first. */
export function CapabilitiesList({ detailed = false }: { detailed?: boolean }) {
  return (
    <ol className="rule">
      {capabilities.map((c, i) => (
        <Reveal as="li" key={c.slug} className="grid gap-6 border-b border-line py-10 md:grid-cols-12 md:gap-8 md:py-14">
          <p className="meta tabular-nums md:col-span-1">{String(i + 1).padStart(2, "0")}</p>
          <h3 id={c.slug} className="display-md md:col-span-5">
            {c.title}
          </h3>
          <div className="md:col-span-5 md:col-start-8">
            <p className="text-ivory/90">{c.summary}</p>
            <p className="mt-4 text-mute">{c.outcome}</p>
            {detailed ? (
              <ul className="mt-6 flex flex-wrap gap-2">
                {c.includes.map((x) => (
                  <li key={x} className="border border-line px-3 py-1.5 text-[0.875rem]">
                    {x}
                  </li>
                ))}
              </ul>
            ) : (
              <Link href={`/capabilities#${c.slug}`} className="link-arrow mt-6">
                What&apos;s included <span className="arrow" aria-hidden="true">→</span>
                <span className="sr-only"> in {c.title}</span>
              </Link>
            )}
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
