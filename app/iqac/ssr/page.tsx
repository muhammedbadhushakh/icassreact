/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "SSR — IQAC",
  description: "The Self Study Report — Ilahia College's comprehensive self-assessment for NAAC accreditation.",
  openGraph: { title: "SSR — IQAC — Ilahia College of Arts & Science", description: "The Self Study Report — Ilahia College's comprehensive self-assessment for NAAC accreditation." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "IQAC", "href": "/iqac"}, {"label": "SSR"}]}
        eyebrow="Internal Quality Assurance Cell"
        title="SSR"
        sub="The Self Study Report — Ilahia College's comprehensive self-assessment for NAAC accreditation."
      />
      <SubpageLayout group="IQAC" current="/iqac/ssr">
          <p>The Self Study Report (SSR) is a comprehensive, evidence-based self-assessment submitted to NAAC as part of the accreditation process, evaluating the College against seven defined quality criteria.</p>
          <h2>The seven NAAC criteria</h2>
          <ul>
            <li>Curricular Aspects</li>
            <li>Teaching-Learning and Evaluation</li>
            <li>Research, Innovations and Extension</li>
            <li>Infrastructure and Learning Resources</li>
            <li>Student Support and Progression</li>
            <li>Governance, Leadership and Management</li>
            <li>Institutional Values and Best Practices</li>
          </ul>
      </SubpageLayout>
    </>
  );
}
