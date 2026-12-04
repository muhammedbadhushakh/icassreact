/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "History — About",
  description: "Three decades of growth, guided by the vision of Ilahia Trust and rooted in the hills of Muvattupuzha.",
  openGraph: { title: "History — About — Ilahia College of Arts & Science", description: "Three decades of growth, guided by the vision of Ilahia Trust and rooted in the hills of Muvattupuzha." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "About", "href": "/about"}, {"label": "History"}]}
        eyebrow="About Ilahia"
        title="History"
        sub="Three decades of growth, guided by the vision of Ilahia Trust and rooted in the hills of Muvattupuzha."
        image="https://icas.ac.in/uploads/downloads/assets/car3-3.png"
      />
      <SubpageLayout group="About" current="/about/history">
          <p>Ilahia College of Arts and Science was established in June 1995 under the auspices of Ilahia Trust, with a mission to bring quality higher education to the people of Muvattupuzha and the surrounding region. What began as a modest institution on a green hillock overlooking the Muvattupuzha–Perumbavoor route has, over 31 years, grown into one of the most sought-after arts and science colleges in the district.</p>
          <p>The College is affiliated to Mahatma Gandhi University and approved by AICTE, and has been accredited by NAAC with a B Grade in recognition of its academic quality, governance and student support systems. Today, Ilahia offers 18+ UG and PG programmes across disciplines ranging from Computer Science and Commerce to Psychology, Economics, English and Social Work.</p>
          <h2>How we have grown</h2>
          <ul>
            <li>1995 — Ilahia College of Arts and Science founded by Ilahia Trust.</li>
            <li>Early 2000s — Expansion of undergraduate programmes across Commerce, Arts and Science streams.</li>
            <li>Affiliation secured with Mahatma Gandhi University, Kottayam.</li>
            <li>AICTE approval obtained for technical and professional programmes.</li>
            <li>NAAC accreditation achieved with B Grade.</li>
            <li>2026 — College completes 31 years of excellence in higher education.</li>
          </ul>
      </SubpageLayout>
    </>
  );
}
