/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "Audit Reports — IQAC",
  description: "Academic and administrative audits that keep institutional processes accountable.",
  openGraph: { title: "Audit Reports — IQAC — Ilahia College of Arts & Science", description: "Academic and administrative audits that keep institutional processes accountable." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "IQAC", "href": "/iqac"}, {"label": "Audit Reports"}]}
        eyebrow="Internal Quality Assurance Cell"
        title="Audit Reports"
        sub="Academic and administrative audits that keep institutional processes accountable."
      />
      <SubpageLayout group="IQAC" current="/iqac/audit-reports">
          <p>Periodic academic and administrative audits are conducted at Ilahia College to independently verify that institutional processes — from examinations to finance — meet expected standards of quality and compliance.</p>
          <ul>
            <li>Academic Audit — reviewing curriculum delivery, evaluation and learning outcomes</li>
            <li>Administrative Audit — reviewing institutional processes, records and compliance</li>
            <li>Findings reported to IQAC and the Governing Council for corrective action</li>
          </ul>
      </SubpageLayout>
    </>
  );
}
