/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "Hostel — Resources",
  description: "Safe, comfortable residential facilities for outstation students.",
  openGraph: { title: "Hostel — Resources — Ilahia College of Arts & Science", description: "Safe, comfortable residential facilities for outstation students." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "Resources", "href": "/resources"}, {"label": "Hostel"}]}
        eyebrow="Campus Resources"
        title="Hostel"
        sub="Safe, comfortable residential facilities for outstation students."
      />
      <SubpageLayout group="Resources" current="/resources/hostel">
          <p>Ilahia College provides hostel accommodation for outstation students who wish to stay closer to campus, with a focus on safety, discipline and a supportive residential environment.</p>
          <h2>Hostel facilities</h2>
          <ul>
            <li>Separate accommodation arrangements with resident warden supervision</li>
            <li>Common mess facility with nutritious daily meals</li>
            <li>Study areas and common recreational spaces</li>
            <li>24-hour security and controlled campus access</li>
          </ul>
          <p>For hostel admission enquiries, fee details and availability, students are advised to contact the College administrative office directly.</p>
      </SubpageLayout>
    </>
  );
}
