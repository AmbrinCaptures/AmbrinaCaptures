import Image from "next/image";
import Link from "next/link";

/**
 * "Where I've worked" logo strip on the home page.
 * Logos are white by default and show their own colors on hover or focus.
 * Each one links to its case study, or to Work when there isn't one yet.
 * Only show a logo here where its use is authorized.
 */
const logos = [
  { name: "Nike EYBL Girls", file: "eybl", w: 250, h: 250, href: "/work/nike-eybl-girls", look: "dark" },
  { name: "Phoenix Suns", file: "phoenix-suns", w: 316, h: 320, href: "/work", look: "color" },
  { name: "GCU Athletics", file: "gcu-athletics", w: 463, h: 166, href: "/work", look: "solid" },
  { name: "Section 7", file: "section-7", w: 319, h: 320, href: "/work/section-7", look: "color" },
  { name: "HoopHall West", file: "hoophall-west", w: 289, h: 320, href: "/work/hoophall-west", look: "color" },
  { name: "Pro Bowl Games", file: "pro-bowl-games", w: 314, h: 320, href: "/work", look: "white" },
] as const;

export function WorkedWith() {
  return (
    <section aria-labelledby="experience-strip" className="worked border-y border-line">
      <div className="shell worked-wrap">
        <h2 id="experience-strip" className="worked-title">
          Where I&apos;ve <br />
          worked
        </h2>
        <ul className="worked-grid">
          {logos.map((l) => (
            <li key={l.file}>
              <Link href={l.href} className={`worked-item worked-${l.look}`}>
                <span className="worked-logo">
                  {/* Decorative: the caption names the organization. */}
                  <Image src={`/media/logos/${l.file}.webp`} alt="" width={l.w} height={l.h} sizes="(min-width: 768px) 10vw, 30vw" />
                </span>
                <span className="worked-name">{l.name}</span>
                <span className="sr-only">{l.href === "/work" ? ", see my work" : ", read the case study"}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
