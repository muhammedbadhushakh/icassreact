/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Alumni",
  description: "Ilahia College Alumni Network — stay connected, share success stories and mentor current students.",
  openGraph: { title: "Alumni — Ilahia College of Arts & Science", description: "Ilahia College Alumni Network — stay connected, share success stories and mentor current students." },
};

export default function Page() {
  return (
    <>
      <section className="bg-[#1e3a5f] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl lg:text-5xl text-white mb-4">Alumni</h1>
          <p className="text-white/80 max-w-2xl mx-auto leading-relaxed">Stay connected with your alma mater. Share your journey, mentor students and grow together.</p>
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-2xl text-[#1e3a5f] mb-4">Alumni Portal Coming Soon</h2>
          <p className="text-stone-600 leading-relaxed">We are building a dedicated alumni portal to help former students reconnect, share achievements and participate in college events. For updates, please contact the college office.</p>
        </div>
      </section>
    </>
  );
}
