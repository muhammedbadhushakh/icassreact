/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "Profile — IQAC",
  description: "A snapshot of Ilahia College's institutional profile as maintained for quality assurance purposes.",
  openGraph: { title: "Profile — IQAC — Ilahia College of Arts & Science", description: "A snapshot of Ilahia College's institutional profile as maintained for quality assurance purposes." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "IQAC", "href": "/iqac"}, {"label": "Profile"}]}
        eyebrow="Internal Quality Assurance Cell"
        title="Profile"
        sub="A snapshot of Ilahia College's institutional profile as maintained for quality assurance purposes."
      />
      <SubpageLayout group="IQAC" current="/iqac/profile">
          <p>The Institutional Profile maintained by IQAC summarises Ilahia College's key facts — accreditation status, affiliations, programmes offered and infrastructure — as reported to NAAC and other regulatory bodies.</p>
          <ul>
            <li>Established: 1995, under Ilahia Trust</li>
            <li>Affiliation: Mahatma Gandhi University, Kottayam</li>
            <li>Approvals: AICTE approved</li>
            <li>Accreditation: NAAC accredited with B Grade</li>
            <li>Programmes: 18+ UG and PG programmes across 10 departments</li>
          </ul>
      </SubpageLayout>
    </>
  );
}
