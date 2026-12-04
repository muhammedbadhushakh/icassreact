/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Ilahia College of Arts & Science, Muvattupuzha. Admissions, enquiries and campus visit information.",
  openGraph: { title: "Contact Us — Ilahia College of Arts & Science", description: "Get in touch with Ilahia College of Arts & Science, Muvattupuzha. Admissions, enquiries and campus visit information." },
};

export default function Page() {
  return (
    <>
      <section className="bg-[#1e3a5f] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl lg:text-5xl text-white mb-4">Contact Us</h1>
          <p className="text-white/80 max-w-2xl mx-auto leading-relaxed">We are here to help. Reach out for admissions, general enquiries or campus visits.</p>
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#5C7A00]">Get in Touch</span>
              <h2 className="font-serif text-3xl text-[#1e3a5f] mt-3 mb-6">Reach Out to Ilahia College</h2>
              <p className="text-stone-600 leading-relaxed mb-10">Whether you have questions about admissions, programmes or campus life, our team is ready to assist you.</p>
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 bg-[#1e3a5f]/10 rounded-lg flex items-center justify-center shrink-0">
                    <svg className="h-5 w-5 text-[#1e3a5f]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-medium text-stone-900">Call us at</h3>
                    <p className="text-stone-600">0485-2811607</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 bg-[#1e3a5f]/10 rounded-lg flex items-center justify-center shrink-0">
                    <svg className="h-5 w-5 text-[#1e3a5f]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-medium text-stone-900">Email us at</h3>
                    <p className="text-stone-600">ilahiaartscollege@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 bg-[#1e3a5f]/10 rounded-lg flex items-center justify-center shrink-0">
                    <svg className="h-5 w-5 text-[#1e3a5f]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-medium text-stone-900">Visit us at</h3>
                    <p className="text-stone-600">Muvattupuzha, Ernakulam, Kerala, India</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-stone-50 p-8 rounded-2xl border border-stone-200">
              <h3 className="font-serif text-xl text-[#1e3a5f] mb-6">Send an Enquiry</h3>
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
