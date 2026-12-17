import Image from "next/image";

/**
 * "Where I've worked" logo strip on the home page.
 * Logos are white by default and show their own colors on hover or focus.
 * Only show a logo here where its use is authorized.
 */
const logos = [
  { name: "Nike EYBL Girls", file: "eybl", w: 250, h: 250, look: "dark" },
  { name: "Phoenix Suns", file: "phoenix-suns", w: 316, h: 320, look: "color" },
  { name: "GCU Athletics", file: "gcu-athletics", w: 463, h: 166, look: "solid" },
  { name: "Section 7", file: "section-7", w: 319, h: 320, look: "color" },
  { name: "HoopHall West", file: "hoophall-west", w: 289, h: 320, look: "color" },
  { name: "Pro Bowl Games", file: "pro-bowl-games", w: 314, h: 320, look: "white" },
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
              <div className={`worked-item worked-${l.look}`}>
                <span className="worked-logo">
                  {/* Decorative: the caption names the organization. */}
                  <Image src={`/media/logos/${l.file}.webp`} alt="" width={l.w} height={l.h} sizes="(min-width: 768px) 10vw, 30vw" />
                </span>
                <span className="worked-name">{l.name}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
