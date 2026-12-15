import Link from "next/link";
import { Reveal } from "@/components/Reveal";

/** What happens after someone reaches out. Knowing the path is half of feeling safe to book. */
export const bookingSteps = [
  {
    title: "Tell me what you need",
    text: "Start a project or book a session. It takes about two minutes, and “Not sure yet” is always a fine answer.",
  },
  {
    title: "Get a plan and a quote",
    text: "I reply personally with ideas and a quote. For larger projects, a proposal with scope, deliverables and schedule.",
  },
  {
    title: "The shoot",
    text: "I handle the details so you can relax and be yourself, on the court, on set or at the park.",
  },
  {
    title: "Your photos or film",
    text: "Edited with care and delivered ready to share, print and keep for years.",
  },
] as const;

export function BookingSteps() {
  return (
    <section aria-labelledby="booking-steps-title" className="shell py-24 md:py-32">
      <div className="grid gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <p className="meta rec mb-5">How booking works</p>
          <h2 id="booking-steps-title" className="display-md">
            From first message <span className="feel font-normal">to final frame.</span>
          </h2>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/contact?path=project" className="btn-solid">
              Start a project <span className="arrow" aria-hidden="true">→</span>
            </Link>
            <Link href="/contact?path=session" className="btn-line">
              Book a session
            </Link>
          </div>
        </Reveal>
        <ol className="grid gap-x-10 gap-y-12 sm:grid-cols-2 md:col-span-7 md:col-start-6">
          {bookingSteps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.06} className="border-t border-line pt-6">
              <p className="meta tabular-nums">0{i + 1}</p>
              <h3 className="display-sm mt-3">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-ivory/85">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Compact version for the contact page sidebar. */
export function BookingStepsCompact() {
  return (
    <div className="mt-12 border-t border-line pt-8">
      <h2 className="meta mb-5">What happens next</h2>
      <ol className="space-y-4 text-sm">
        {bookingSteps.map((s, i) => (
          <li key={s.title} className="flex gap-4">
            <span className="meta tabular-nums">0{i + 1}</span>
            <span>
              <span className="block text-ivory">{s.title}</span>
              <span className="mt-1 block text-mute">{s.text}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
