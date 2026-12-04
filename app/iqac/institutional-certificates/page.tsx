/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "Institutional Certificates — IQAC",
  description: "Approvals and recognitions that affirm Ilahia College's institutional standing.",
  openGraph: { title: "Institutional Certificates — IQAC — Ilahia College of Arts & Science", description: "Approvals and recognitions that affirm Ilahia College's institutional standing." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "IQAC", "href": "/iqac"}, {"label": "Institutional Certificates"}]}
        eyebrow="Internal Quality Assurance Cell"
        title="Institutional Certificates"
        sub="Approvals and recognitions that affirm Ilahia College's institutional standing."
      />
      <SubpageLayout group="IQAC" current="/iqac/institutional-certificates">
          <p>Ilahia College holds a set of formal approvals and certifications from regulatory and accreditation bodies that affirm its academic quality and compliance standing.</p>
          <ul>
            <li>NAAC Accreditation Certificate — B Grade</li>
            <li>AICTE Approval Certificate</li>
            <li>Mahatma Gandhi University Affiliation Certificate</li>
            <li>Ilahia Trust Registration & Institutional Recognition</li>
          </ul>
          <p>Copies of these certificates are available for inspection at the administrative office and are referenced in the College's official NAAC submissions.</p>
      </SubpageLayout>
    </>
  );
}
