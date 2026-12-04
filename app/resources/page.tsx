/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resources",
  description: "Resources at Ilahia College — central library, digital resources, downloads, magazine and brochure.",
  openGraph: { title: "Resources — Ilahia College of Arts & Science", description: "Resources at Ilahia College — central library, digital resources, downloads, magazine and brochure." },
};

export default function Page() {
  return (
    <>
      <section className="bg-[#1e3a5f] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl lg:text-5xl text-white mb-4">Resources</h1>
          <p className="text-white/80 max-w-2xl mx-auto leading-relaxed">Library, digital resources and essential documents for students and faculty.</p>
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#5C7A00]">Knowledge Centre</span>
              <h2 className="font-serif text-3xl text-[#1e3a5f] mt-3 mb-6">College Library</h2>
              <p className="text-stone-600 leading-relaxed mb-4">The aim of the library is to serve the needs of students, faculty and research scholars. The Library includes a large number of books, national and international journals.</p>
              <p className="text-stone-600 leading-relaxed mb-4">The central library is fully automated with IMPRESS ERP software. This software has a Web OPAC where students can browse the availability of library materials such as books, journals, CDs, back volumes and project reports.</p>
              <p className="text-stone-600 leading-relaxed">The central library has remote access facility to e-books, e-journals, e-databases and membership libraries like British Council. Books are bar-coded and circulated through the software.</p>
            </div>
            <div>
              <img src="/assets/images/campus-library.jpg" alt="College library interior" className="rounded-2xl shadow-lg" loading="lazy" />
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-stone-50 p-8 rounded-2xl border border-stone-200">
              <h3 className="font-serif text-xl text-[#1e3a5f] mb-3">Magazine</h3>
              <p className="text-stone-600 text-sm leading-relaxed mb-6">IMPULSE — the official newsletter keeping the campus informed and engaged.</p>
              <a href="#" className="text-sm font-semibold text-[#5C7A00] hover:underline">Access Magazine →</a>
            </div>
            <div className="bg-stone-50 p-8 rounded-2xl border border-stone-200">
              <h3 className="font-serif text-xl text-[#1e3a5f] mb-3">Brochure</h3>
              <p className="text-stone-600 text-sm leading-relaxed mb-6">Download the college brochure for detailed programme and admission information.</p>
              <a href="#" className="text-sm font-semibold text-[#5C7A00] hover:underline">Access Brochure →</a>
            </div>
            <div className="bg-stone-50 p-8 rounded-2xl border border-stone-200">
              <h3 className="font-serif text-xl text-[#1e3a5f] mb-3">Downloads</h3>
              <p className="text-stone-600 text-sm leading-relaxed mb-6">Access academic calendars, forms, syllabi and other essential documents.</p>
              <a href="#" className="text-sm font-semibold text-[#5C7A00] hover:underline">Access Downloads →</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
