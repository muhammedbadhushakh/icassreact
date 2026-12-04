/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "Auditorium/Halls — Resources",
  description: "Seminar halls and a main auditorium hosting the College's biggest events.",
  openGraph: { title: "Auditorium/Halls — Resources — Ilahia College of Arts & Science", description: "Seminar halls and a main auditorium hosting the College's biggest events." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "Resources", "href": "/resources"}, {"label": "Auditorium/Halls"}]}
        eyebrow="Campus Resources"
        title="Auditorium/Halls"
        sub="Seminar halls and a main auditorium hosting the College's biggest events."
      />
      <SubpageLayout group="Resources" current="/resources/auditorium-halls">
          <p>Ilahia College's auditorium and seminar halls provide the venue for everything from academic seminars and guest lectures to cultural festivals such as College Day, Showbiz Film Festival and the Akhdar Film Festival.</p>
          <h2>Facility highlights</h2>
          <ul>
            <li>Main auditorium with seating for large gatherings and events</li>
            <li>Smaller seminar halls for departmental sessions and workshops</li>
            <li>Audio-visual equipment for presentations and performances</li>
            <li>Regular host to association inaugurations, seminars and cultural festivals</li>
          </ul>
      </SubpageLayout>
    </>
  );
}
