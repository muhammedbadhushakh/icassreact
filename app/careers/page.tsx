/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers",
  description: "Career opportunities at Ilahia College of Arts & Science. Join our academic and administrative team.",
  openGraph: { title: "Careers — Ilahia College of Arts & Science", description: "Career opportunities at Ilahia College of Arts & Science. Join our academic and administrative team." },
};

export default function Page() {
  return (
    <>
      <section className="bg-[#1e3a5f] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl lg:text-5xl text-white mb-4">Careers</h1>
          <p className="text-white/80 max-w-2xl mx-auto leading-relaxed">Join a community dedicated to academic excellence and holistic student development.</p>
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-2xl text-[#1e3a5f] mb-4">Current Openings</h2>
          <p className="text-stone-600 leading-relaxed">There are no open positions at the moment. Please check back later or send your resume to the college office for future opportunities.</p>
        </div>
      </section>
    </>
  );
}
