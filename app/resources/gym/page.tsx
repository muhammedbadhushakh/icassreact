/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "Gym — Resources",
  description: "An on-campus fitness centre to keep students active alongside their studies.",
  openGraph: { title: "Gym — Resources — Ilahia College of Arts & Science", description: "An on-campus fitness centre to keep students active alongside their studies." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "Resources", "href": "/resources"}, {"label": "Gym"}]}
        eyebrow="Campus Resources"
        title="Gym"
        sub="An on-campus fitness centre to keep students active alongside their studies."
      />
      <SubpageLayout group="Resources" current="/resources/gym">
          <p>The College fitness centre gives students access to basic strength and cardio equipment on campus, encouraging a healthy, active lifestyle alongside academic commitments.</p>
          <h2>Facility highlights</h2>
          <ul>
            <li>Basic strength training and cardio equipment</li>
            <li>Supervised access during designated hours</li>
            <li>Open to all students across departments</li>
          </ul>
      </SubpageLayout>
    </>
  );
}
