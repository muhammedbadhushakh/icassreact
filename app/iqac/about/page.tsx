/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "About — IQAC",
  description: "Driving continuous quality improvement across every aspect of Ilahia College.",
  openGraph: { title: "About — IQAC — Ilahia College of Arts & Science", description: "Driving continuous quality improvement across every aspect of Ilahia College." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "IQAC", "href": "/iqac"}, {"label": "About"}]}
        eyebrow="Internal Quality Assurance Cell"
        title="About"
        sub="Driving continuous quality improvement across every aspect of Ilahia College."
      />
      <SubpageLayout group="IQAC" current="/iqac/about">
          <p>The Internal Quality Assurance Cell (IQAC) at Ilahia College was established in line with NAAC guidelines to develop a system for conscious, consistent and catalytic improvement in the overall performance of the institution.</p>
          <h2>What IQAC does</h2>
          <ul>
            <li>Channels institutional efforts towards academic and administrative quality</li>
            <li>Promotes the adoption of best practices in teaching, learning and evaluation</li>
            <li>Coordinates NAAC accreditation processes, including SSR and AQAR preparation</li>
            <li>Facilitates feedback collection and its use in institutional improvement</li>
          </ul>
      </SubpageLayout>
    </>
  );
}
