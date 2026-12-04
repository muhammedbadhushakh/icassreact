"use client";

import { useState } from "react";

const PROGRAMMES = [
  "BCA / BCA (Hons.)",
  "BBA / BBA (Hons.)",
  "B.Com Programmes",
  "BA English / Economics",
  "BSc Psychology / Cyber Forensic",
  "PG Programmes",
];

const inputClass =
  "w-full rounded-lg border border-stone-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20";
const labelClass = "block text-sm font-medium text-stone-700 mb-1";

/**
 * The original static form had no backend (submitting just reloaded the page).
 * Until one exists, submitting opens the visitor's mail client with the enquiry
 * pre-filled and addressed to the college.
 */
export default function EnquiryForm() {
  const [values, setValues] = useState({ name: "", email: "", phone: "", program: "", message: "" });
  const set = (k: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Phone: ${values.phone}`,
      `Programme of interest: ${values.program}`,
      "",
      values.message,
    ].join("\n");
    window.location.href = `mailto:ilahiaartscollege@gmail.com?subject=${encodeURIComponent("Enquiry from website")}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className={labelClass}>Full Name</label>
          <input type="text" id="name" className={inputClass} placeholder="Your name" value={values.name} onChange={set("name")} />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>Email</label>
          <input type="email" id="email" className={inputClass} placeholder="you@example.com" value={values.email} onChange={set("email")} />
        </div>
      </div>
      <div>
        <label htmlFor="phone" className={labelClass}>Phone</label>
        <input type="tel" id="phone" className={inputClass} placeholder="Your phone number" value={values.phone} onChange={set("phone")} />
      </div>
      <div>
        <label htmlFor="program" className={labelClass}>Programme of Interest</label>
        <select id="program" className={inputClass} value={values.program} onChange={set("program")}>
          <option value="">Select a programme</option>
          {PROGRAMMES.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="message" className={labelClass}>Message</label>
        <textarea id="message" rows={4} className={inputClass} placeholder="How can we help you?" value={values.message} onChange={set("message")} />
      </div>
      <button
        type="submit"
        className="w-full rounded-full bg-[#1e3a5f] px-8 py-3 text-sm font-semibold text-white hover:bg-[#1e3a5f]/90 transition-colors"
      >
        Submit Enquiry
      </button>
    </form>
  );
}
