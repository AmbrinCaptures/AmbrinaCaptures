import { credibility } from "@/content/site";
import { Reveal } from "@/components/Reveal";

/**
 * Experience, kept honest: employment and internships, event coverage and direct clients
 * are shown as separate groups so no organization appears as a client
 * when it was not one.
 */
export function Credibility() {
  const groups = [credibility.staff, credibility.events, credibility.clients];
  return (
    <section aria-labelledby="experience-title" className="shell py-24 md:py-32">
      <div className="grid gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <p className="meta rec mb-5">Experience</p>
          <h2 id="experience-title" className="display-md max-w-sm">
            Where I&apos;ve worked.
          </h2>
          <p className="mt-6 max-w-sm text-mute">{credibility.recognition}</p>
        </Reveal>

        <div className="grid gap-10 sm:grid-cols-2 md:col-span-8 lg:grid-cols-3">
          {groups.map((g, gi) => (
            <Reveal key={g.title} delay={gi * 0.08}>
              <h3 className="text-[0.9375rem] font-medium">{g.title}</h3>
              <p className="meta mt-1">{g.note}</p>
              <ul className="rule mt-5">
                {g.items.map((item) => (
                  <li key={item.name} className="border-b border-line py-4">
                    <p className="display-sm text-[1.35rem]">{item.name}</p>
                    <p className="meta mt-1.5">{item.detail}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
