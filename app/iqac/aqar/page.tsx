/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "AQAR — IQAC",
  description: "Annual Quality Assurance Reports documenting the College's yearly quality initiatives.",
  openGraph: { title: "AQAR — IQAC — Ilahia College of Arts & Science", description: "Annual Quality Assurance Reports documenting the College's yearly quality initiatives." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "IQAC", "href": "/iqac"}, {"label": "AQAR"}]}
        eyebrow="Internal Quality Assurance Cell"
        title="AQAR"
        sub="Annual Quality Assurance Reports documenting the College's yearly quality initiatives."
      />
      <SubpageLayout group="IQAC" current="/iqac/aqar">
          <p>The Annual Quality Assurance Report (AQAR) is prepared each academic year to record the quality-related activities undertaken by Ilahia College, as required under the NAAC assessment and accreditation framework.</p>
          <h2>AQAR typically covers</h2>
          <ul>
            <li>Curricular aspects and academic planning</li>
            <li>Teaching, learning and evaluation initiatives</li>
            <li>Research, innovation and extension activities</li>
            <li>Infrastructure and learning resources</li>
            <li>Student support and progression</li>
            <li>Governance, leadership and management</li>
          </ul>
          <p>Year-wise AQAR documents are compiled by IQAC and made available as part of the College's NAAC submission records.</p>
      </SubpageLayout>
    </>
  );
}
