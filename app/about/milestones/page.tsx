/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "Milestones — About",
  description: "Key moments in the journey of Ilahia College over the past three decades.",
  openGraph: { title: "Milestones — About — Ilahia College of Arts & Science", description: "Key moments in the journey of Ilahia College over the past three decades." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "About", "href": "/about"}, {"label": "Milestones"}]}
        eyebrow="About Ilahia"
        title="Milestones"
        sub="Key moments in the journey of Ilahia College over the past three decades."
      />
      <SubpageLayout group="About" current="/about/milestones">
          <p>From its founding to the present day, Ilahia College has reached several important milestones that mark its steady growth as an institution of higher learning.</p>
          <ul>
            <li>1995 — College established by Ilahia Trust in Muvattupuzha.</li>
            <li>Affiliation with Mahatma Gandhi University granted for undergraduate programmes.</li>
            <li>Introduction of postgraduate programmes including M.Com, MSc Psychology and MSc Computer Science.</li>
            <li>AICTE approval secured for professional and technical courses such as BCA.</li>
            <li>NAAC accreditation with B Grade awarded to the College.</li>
            <li>Launch of the BSc Cyber Forensic programme, among the first of its kind in the region.</li>
            <li>Establishment of the Institution's Innovation Council and IPR Cell.</li>
            <li>2026 — 31st anniversary celebrated alongside strong placement outcomes, with over 1,200 students placed and an average package of ₹6 LPA.</li>
          </ul>
      </SubpageLayout>
    </>
  );
}
