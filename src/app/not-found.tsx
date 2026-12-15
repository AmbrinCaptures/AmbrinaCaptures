import Link from "next/link";

export default function NotFound() {
  return (
    <section className="shell flex min-h-[80svh] flex-col justify-center pb-20 pt-36">
      <p className="meta rec mb-6">404 · Off the frame</p>
      <h1 className="display-lg max-w-[14ch]">
        This page didn&apos;t make <span className="feel font-normal">the cut.</span>
      </h1>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link href="/" className="btn btn-solid">Back to home <span className="arrow" aria-hidden="true">→</span></Link>
        <Link href="/work" className="btn btn-line">See the work</Link>
      </div>
    </section>
  );
}
