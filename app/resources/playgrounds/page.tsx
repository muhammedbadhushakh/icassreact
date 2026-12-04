/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "Playgrounds — Resources",
  description: "Sports grounds and courts that fuel the College's active, competitive sporting culture.",
  openGraph: { title: "Playgrounds — Resources — Ilahia College of Arts & Science", description: "Sports grounds and courts that fuel the College's active, competitive sporting culture." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "Resources", "href": "/resources"}, {"label": "Playgrounds"}]}
        eyebrow="Campus Resources"
        title="Playgrounds"
        sub="Sports grounds and courts that fuel the College's active, competitive sporting culture."
      />
      <SubpageLayout group="Resources" current="/resources/playgrounds">
          <p>Ilahia College maintains playgrounds and courts that support a wide range of sports, reflecting the College's belief that physical activity and teamwork are as important as academic achievement.</p>
          <h2>Facilities available</h2>
          <ul>
            <li>Football and general sports ground</li>
            <li>Basketball and volleyball courts</li>
            <li>Athletics and track & field practice space</li>
            <li>Venue for the Annual Sports Meet and inter-department tournaments</li>
          </ul>
      </SubpageLayout>
    </>
  );
}
