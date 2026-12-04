/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "Institution Innovation Council — Innovation",
  description: "Ilahia's Institution's Innovation Council (IIC) fosters a culture of ideation and problem-solving.",
  openGraph: { title: "Institution Innovation Council — Innovation — Ilahia College of Arts & Science", description: "Ilahia's Institution's Innovation Council (IIC) fosters a culture of ideation and problem-solving." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "Innovation", "href": "/innovation"}, {"label": "Institution Innovation Council"}]}
        eyebrow="Innovation @ Ilahia"
        title="Institution Innovation Council"
        sub="Ilahia's Institution's Innovation Council (IIC) fosters a culture of ideation and problem-solving."
      />
      <SubpageLayout group="Innovation" current="/innovation/institution-innovation-council">
          <p>The Institution's Innovation Council (IIC) at Ilahia College is set up to promote innovation, creativity and an entrepreneurial mindset among students, in line with national initiatives to build an innovation ecosystem in higher education.</p>
          <h2>IIC activities</h2>
          <ul>
            <li>Ideathons and hackathons encouraging student problem-solving</li>
            <li>Innovation awareness campaigns and workshops</li>
            <li>Mentorship connecting student ideas with faculty expertise</li>
            <li>Coordination with national innovation and startup initiatives</li>
          </ul>
      </SubpageLayout>
    </>
  );
}
