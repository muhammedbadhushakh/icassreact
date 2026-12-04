/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "IPR Cell — Innovation",
  description: "Raising awareness of intellectual property rights and supporting patent filing on campus.",
  openGraph: { title: "IPR Cell — Innovation — Ilahia College of Arts & Science", description: "Raising awareness of intellectual property rights and supporting patent filing on campus." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "Innovation", "href": "/innovation"}, {"label": "IPR Cell"}]}
        eyebrow="Innovation @ Ilahia"
        title="IPR Cell"
        sub="Raising awareness of intellectual property rights and supporting patent filing on campus."
      />
      <SubpageLayout group="Innovation" current="/innovation/ipr-cell">
          <p>The IPR Cell at Ilahia College works to build awareness of intellectual property rights among students and faculty, and to support the documentation and filing of patents, copyrights and other protections arising from campus research and projects.</p>
          <h2>What the IPR Cell does</h2>
          <ul>
            <li>Conducts awareness sessions and workshops on patents, copyrights and trademarks</li>
            <li>Guides students and faculty through the patent filing process</li>
            <li>Maintains records of IPR-related activity and outcomes across departments</li>
            <li>Works alongside the Innovation & Entrepreneurship Development Cell on student projects</li>
          </ul>
      </SubpageLayout>
    </>
  );
}
