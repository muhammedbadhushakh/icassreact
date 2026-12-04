/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Academics",
  description: "Explore UG and PG programmes at Ilahia College including BCA, BBA, B.Com, BA, BSc, MSc, M.Com, MA English and more.",
  openGraph: { title: "Academics — Ilahia College of Arts & Science", description: "Explore UG and PG programmes at Ilahia College including BCA, BBA, B.Com, BA, BSc, MSc, M.Com, MA English and more." },
};

export default function Page() {
  return (
    <>
      <section className="bg-[#1e3a5f] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl lg:text-5xl text-white mb-4">Academics @ ILAHIA</h1>
          <p className="text-white/80 max-w-2xl mx-auto leading-relaxed">Industry-relevant course content and skill-based learning methods form the crux of our programme offerings.</p>
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#5C7A00]">Undergraduate</span>
            <h2 className="font-serif text-3xl text-[#1e3a5f] mt-3 mb-4">UG Programmes</h2>
            <p className="text-stone-600 max-w-2xl">Four-year Honours programmes under FYUGP and traditional three-year Model I/II programmes affiliated to MG University.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 hover:border-[#1e3a5f]/30 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-serif text-lg text-[#1e3a5f]">BCA (Hons.)</h3>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-[#B6FF00]/10 text-[#5C7A00] px-2 py-1 rounded">AICTE Approved</span>
              </div>
              <div className="flex items-center gap-4 text-sm text-stone-600">
                <span>8 Semester</span>
                <span className="h-1 w-1 rounded-full bg-stone-400" />
                <span>₹21,000 / sem</span>
              </div>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 hover:border-[#1e3a5f]/30 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-serif text-lg text-[#1e3a5f]">BBA (Hons.)</h3>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-[#B6FF00]/10 text-[#5C7A00] px-2 py-1 rounded">AICTE Approved</span>
              </div>
              <div className="flex items-center gap-4 text-sm text-stone-600">
                <span>8 Semester</span>
                <span className="h-1 w-1 rounded-full bg-stone-400" />
                <span>₹10,080 / sem</span>
              </div>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 hover:border-[#1e3a5f]/30 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-serif text-lg text-[#1e3a5f]">B.A. (Hons.) Economics</h3>
              </div>
              <div className="flex items-center gap-4 text-sm text-stone-600">
                <span>8 Semester</span>
                <span className="h-1 w-1 rounded-full bg-stone-400" />
                <span>₹10,080 / sem</span>
              </div>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 hover:border-[#1e3a5f]/30 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-serif text-lg text-[#1e3a5f]">B.A. (Hons.) English</h3>
              </div>
              <div className="flex items-center gap-4 text-sm text-stone-600">
                <span>8 Semester</span>
                <span className="h-1 w-1 rounded-full bg-stone-400" />
                <span>₹10,080 / sem</span>
              </div>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 hover:border-[#1e3a5f]/30 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-serif text-lg text-[#1e3a5f]">B.Com (Hons.) Accounting</h3>
              </div>
              <div className="flex items-center gap-4 text-sm text-stone-600">
                <span>8 Semester</span>
                <span className="h-1 w-1 rounded-full bg-stone-400" />
                <span>₹10,080 / sem</span>
              </div>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 hover:border-[#1e3a5f]/30 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-serif text-lg text-[#1e3a5f]">B.Com (Hons.) Finance & Taxation</h3>
              </div>
              <div className="flex items-center gap-4 text-sm text-stone-600">
                <span>8 Semester</span>
                <span className="h-1 w-1 rounded-full bg-stone-400" />
                <span>₹10,080 / sem</span>
              </div>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 hover:border-[#1e3a5f]/30 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-serif text-lg text-[#1e3a5f]">B.Com (Hons.) Logistics Management</h3>
              </div>
              <div className="flex items-center gap-4 text-sm text-stone-600">
                <span>8 Semester</span>
                <span className="h-1 w-1 rounded-full bg-stone-400" />
                <span>₹10,080 / sem</span>
              </div>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 hover:border-[#1e3a5f]/30 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-serif text-lg text-[#1e3a5f]">B.Sc. (Hons.) Psychology</h3>
              </div>
              <div className="flex items-center gap-4 text-sm text-stone-600">
                <span>8 Semester</span>
                <span className="h-1 w-1 rounded-full bg-stone-400" />
                <span>₹12,600 / sem</span>
              </div>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 hover:border-[#1e3a5f]/30 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-serif text-lg text-[#1e3a5f]">B.Sc. (Hons.) Cyber Forensic</h3>
              </div>
              <div className="flex items-center gap-4 text-sm text-stone-600">
                <span>8 Semester</span>
                <span className="h-1 w-1 rounded-full bg-stone-400" />
                <span>₹21,000 / sem</span>
              </div>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 hover:border-[#1e3a5f]/30 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-serif text-lg text-[#1e3a5f]">B.Sc. (Hons.) Computer Science</h3>
              </div>
              <div className="flex items-center gap-4 text-sm text-stone-600">
                <span>8 Semester</span>
                <span className="h-1 w-1 rounded-full bg-stone-400" />
                <span>₹21,000 / sem</span>
              </div>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 hover:border-[#1e3a5f]/30 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-serif text-lg text-[#1e3a5f]">B.Com with Computer Application (Model I)</h3>
              </div>
              <div className="flex items-center gap-4 text-sm text-stone-600">
                <span>6 Semester</span>
                <span className="h-1 w-1 rounded-full bg-stone-400" />
                <span>—</span>
              </div>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 hover:border-[#1e3a5f]/30 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-serif text-lg text-[#1e3a5f]">B.Com with Finance & Taxation (Model II)</h3>
              </div>
              <div className="flex items-center gap-4 text-sm text-stone-600">
                <span>6 Semester</span>
                <span className="h-1 w-1 rounded-full bg-stone-400" />
                <span>₹10,080 / sem</span>
              </div>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 hover:border-[#1e3a5f]/30 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-serif text-lg text-[#1e3a5f]">BCA</h3>
              </div>
              <div className="flex items-center gap-4 text-sm text-stone-600">
                <span>6 Semester</span>
                <span className="h-1 w-1 rounded-full bg-stone-400" />
                <span>₹21,000 / sem</span>
              </div>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 hover:border-[#1e3a5f]/30 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-serif text-lg text-[#1e3a5f]">BSc Cyber Forensic</h3>
              </div>
              <div className="flex items-center gap-4 text-sm text-stone-600">
                <span>6 Semester</span>
                <span className="h-1 w-1 rounded-full bg-stone-400" />
                <span>₹21,000 / sem</span>
              </div>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 hover:border-[#1e3a5f]/30 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-serif text-lg text-[#1e3a5f]">BBA</h3>
              </div>
              <div className="flex items-center gap-4 text-sm text-stone-600">
                <span>6 Semester</span>
                <span className="h-1 w-1 rounded-full bg-stone-400" />
                <span>₹10,080 / sem</span>
              </div>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 hover:border-[#1e3a5f]/30 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-serif text-lg text-[#1e3a5f]">BSc Psychology</h3>
              </div>
              <div className="flex items-center gap-4 text-sm text-stone-600">
                <span>6 Semester</span>
                <span className="h-1 w-1 rounded-full bg-stone-400" />
                <span>₹12,600 / sem</span>
              </div>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 hover:border-[#1e3a5f]/30 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-serif text-lg text-[#1e3a5f]">BA Economics</h3>
              </div>
              <div className="flex items-center gap-4 text-sm text-stone-600">
                <span>6 Semester</span>
                <span className="h-1 w-1 rounded-full bg-stone-400" />
                <span>—</span>
              </div>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 hover:border-[#1e3a5f]/30 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-serif text-lg text-[#1e3a5f]">BA English</h3>
              </div>
              <div className="flex items-center gap-4 text-sm text-stone-600">
                <span>6 Semester</span>
                <span className="h-1 w-1 rounded-full bg-stone-400" />
                <span>—</span>
              </div>
            </div>
          </div>
          <div className="mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#5C7A00]">Postgraduate</span>
            <h2 className="font-serif text-3xl text-[#1e3a5f] mt-3 mb-4">PG Programmes</h2>
            <p className="text-stone-600 max-w-2xl">Advanced two-year postgraduate programmes designed for research, academia and professional leadership.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 hover:border-[#1e3a5f]/30 transition-colors">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">M.A. English</h3>
              <div className="flex items-center gap-4 text-sm text-stone-600">
                <span>4 Semester</span>
                <span className="h-1 w-1 rounded-full bg-stone-400" />
                <span>₹21,000 / sem</span>
              </div>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 hover:border-[#1e3a5f]/30 transition-colors">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">MSc Computer Science</h3>
              <div className="flex items-center gap-4 text-sm text-stone-600">
                <span>4 Semester</span>
                <span className="h-1 w-1 rounded-full bg-stone-400" />
                <span>—</span>
              </div>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 hover:border-[#1e3a5f]/30 transition-colors">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">M.Sc. Psychology</h3>
              <div className="flex items-center gap-4 text-sm text-stone-600">
                <span>4 Semester</span>
                <span className="h-1 w-1 rounded-full bg-stone-400" />
                <span>₹25,200 / sem</span>
              </div>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 hover:border-[#1e3a5f]/30 transition-colors">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">M.Com (Finance)</h3>
              <div className="flex items-center gap-4 text-sm text-stone-600">
                <span>4 Semester</span>
                <span className="h-1 w-1 rounded-full bg-stone-400" />
                <span>₹21,000 / sem</span>
              </div>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 hover:border-[#1e3a5f]/30 transition-colors">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">B.Lib.I.Sc</h3>
              <div className="flex items-center gap-4 text-sm text-stone-600">
                <span>2 Semester</span>
                <span className="h-1 w-1 rounded-full bg-stone-400" />
                <span>₹15,000 / sem</span>
              </div>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 hover:border-[#1e3a5f]/30 transition-colors">
              <h3 className="font-serif text-lg text-[#1e3a5f] mb-3">Master of Social Work</h3>
              <div className="flex items-center gap-4 text-sm text-stone-600">
                <span>4 Semester</span>
                <span className="h-1 w-1 rounded-full bg-stone-400" />
                <span>₹21,000 / sem</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
