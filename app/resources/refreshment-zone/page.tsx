/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "Refreshment Zone — Resources",
  description: "A lively campus canteen serving students throughout the day.",
  openGraph: { title: "Refreshment Zone — Resources — Ilahia College of Arts & Science", description: "A lively campus canteen serving students throughout the day." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "Resources", "href": "/resources"}, {"label": "Refreshment Zone"}]}
        eyebrow="Campus Resources"
        title="Refreshment Zone"
        sub="A lively campus canteen serving students throughout the day."
      />
      <SubpageLayout group="Resources" current="/resources/refreshment-zone">
          <p>The Refreshment Zone is where campus life happens between classes — a welcoming canteen space offering a variety of snacks and meals in a clean, comfortable setting.</p>
          <h2>Facility highlights</h2>
          <ul>
            <li>Freshly prepared snacks, meals and beverages</li>
            <li>Hygienic food preparation and service standards</li>
            <li>Ample seating for students to relax between classes</li>
          </ul>
      </SubpageLayout>
    </>
  );
}
