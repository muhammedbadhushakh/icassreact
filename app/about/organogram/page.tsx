/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "Organogram — About",
  description: "How responsibility and reporting flow across the Ilahia College institutional structure.",
  openGraph: { title: "Organogram — About — Ilahia College of Arts & Science", description: "How responsibility and reporting flow across the Ilahia College institutional structure." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "About", "href": "/about"}, {"label": "Organogram"}]}
        eyebrow="About Ilahia"
        title="Organogram"
        sub="How responsibility and reporting flow across the Ilahia College institutional structure."
      />
      <SubpageLayout group="About" current="/about/organogram">
          <p>The organisational structure of Ilahia College ensures clear lines of responsibility from the Governing Body down to individual departments, supporting effective decision-making at every level.</p>
          <div style={{ margin: "24px 0 32px" }}>
            <img src="https://icas.ac.in/uploads/downloads/assets/orgchart.jpg" alt="Ilahia College organization chart" style={{ maxWidth: "100%", height: "auto", borderRadius: "12px", boxShadow: "0 4px 14px rgba(0,0,0,0.12)" }} loading="lazy" />
          </div>
          <h2>Institutional hierarchy</h2>
          <ul>
            <li>Ilahia Trust (Managing Body)</li>
            <li>Governing Council</li>
            <li>Principal</li>
            <li>Vice Principal</li>
            <li>IQAC & Administrative Officer (parallel to academic wing)</li>
            <li>Heads of Departments (HODs)</li>
            <li>Faculty Members</li>
            <li>Non-teaching Staff & Support Services</li>
          </ul>
          <p>This structure is designed to keep academic decision-making close to departments while maintaining consistent institution-wide policy through the Principal's office and IQAC.</p>
      </SubpageLayout>
    </>
  );
}
