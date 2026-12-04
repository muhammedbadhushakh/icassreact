/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "Composition — IQAC",
  description: "The IQAC committee brings together academic leadership, staff, students and external stakeholders.",
  openGraph: { title: "Composition — IQAC — Ilahia College of Arts & Science", description: "The IQAC committee brings together academic leadership, staff, students and external stakeholders." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "IQAC", "href": "/iqac"}, {"label": "Composition"}]}
        eyebrow="Internal Quality Assurance Cell"
        title="Composition"
        sub="The IQAC committee brings together academic leadership, staff, students and external stakeholders."
      />
      <SubpageLayout group="IQAC" current="/iqac/composition">
          <p>In keeping with NAAC guidelines, the IQAC at Ilahia College is composed of a diverse set of members representing different stakeholder groups within and outside the institution.</p>
          <h2>Typical composition</h2>
          <ul>
            <li>Chairperson — the Principal of the College</li>
            <li>IQAC Coordinator — senior faculty member</li>
            <li>Senior faculty representatives from various departments</li>
            <li>Administrative staff representative</li>
            <li>Student representative</li>
            <li>Alumni representative</li>
            <li>Representative from local society / management</li>
            <li>Employer / industry representative</li>
          </ul>
      </SubpageLayout>
    </>
  );
}
