/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "College Bus — Resources",
  description: "Convenient, safe transportation connecting students from nearby towns to the campus.",
  openGraph: { title: "College Bus — Resources — Ilahia College of Arts & Science", description: "Convenient, safe transportation connecting students from nearby towns to the campus." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "Resources", "href": "/resources"}, {"label": "College Bus"}]}
        eyebrow="Campus Resources"
        title="College Bus"
        sub="Convenient, safe transportation connecting students from nearby towns to the campus."
      />
      <SubpageLayout group="Resources" current="/resources/college-bus">
          <p>Ilahia College operates a bus service covering key routes around Muvattupuzha and neighbouring areas, making the daily commute easier and safer for students who live off campus.</p>
          <h2>Transportation highlights</h2>
          <ul>
            <li>Multiple routes covering Muvattupuzha and surrounding localities</li>
            <li>Fixed morning and evening timings aligned with the College schedule</li>
            <li>Trained drivers and supervised boarding for student safety</li>
          </ul>
          <p>For current routes, timings and bus-pass details, students should contact the administrative office at the start of each academic year.</p>
      </SubpageLayout>
    </>
  );
}
