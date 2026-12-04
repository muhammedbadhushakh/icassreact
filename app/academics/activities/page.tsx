/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "Activities — Academics",
  description: "Seminars, workshops, industrial visits and add-on learning beyond the regular curriculum.",
  openGraph: { title: "Activities — Academics — Ilahia College of Arts & Science", description: "Seminars, workshops, industrial visits and add-on learning beyond the regular curriculum." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "Academics", "href": "/academics"}, {"label": "Activities"}]}
        eyebrow="Academics @ Ilahia"
        title="Activities"
        sub="Seminars, workshops, industrial visits and add-on learning beyond the regular curriculum."
      />
      <SubpageLayout group="Academics" current="/academics/activities">
          <p>Ilahia College complements classroom teaching with a steady calendar of academic activities designed to expose students to real-world applications, current research and professional skills.</p>
          <h2>Typical academic activities</h2>
          <ul>
            <li>Departmental seminars and guest lectures by industry and academic experts</li>
            <li>Workshops on emerging tools, technologies and research methods</li>
            <li>Industrial visits and field trips relevant to each programme</li>
            <li>Student paper presentations and project exhibitions</li>
            <li>Internships and practical training tie-ups with local organisations</li>
            <li>Association inaugurations and department-level events (e.g. Computer Science Association, Commerce Association)</li>
          </ul>
      </SubpageLayout>
    </>
  );
}
