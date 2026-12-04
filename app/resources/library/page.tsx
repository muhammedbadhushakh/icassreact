/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "Library — Resources",
  description: "A well-stocked reading environment with reference material, periodicals and a digital resource corner.",
  openGraph: { title: "Library — Resources — Ilahia College of Arts & Science", description: "A well-stocked reading environment with reference material, periodicals and a digital resource corner." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "Resources", "href": "/resources"}, {"label": "Library"}]}
        eyebrow="Campus Resources"
        title="Library"
        sub="A well-stocked reading environment with reference material, periodicals and a digital resource corner."
      />
      <SubpageLayout group="Resources" current="/resources/library">
          <p>The Central Library at Ilahia College is a quiet, well-organised space that supports focused study and research, with a growing collection across all disciplines taught at the College.</p>
          <h2>Facility highlights</h2>
          <ul>
            <li>Spacious reading room with individual and group study seating</li>
            <li>Dedicated reference and periodicals section</li>
            <li>Digital resource corner with internet-enabled systems</li>
            <li>Subject-wise collection aligned to all UG and PG programmes</li>
          </ul>
          <p>For details on e-journals, OPAC and other academic-facing library services, see Library under the Academics menu.</p>
      </SubpageLayout>
    </>
  );
}
