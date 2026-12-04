/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "Counselling Center — Resources",
  description: "Confidential support for students' mental health and personal wellbeing.",
  openGraph: { title: "Counselling Center — Resources — Ilahia College of Arts & Science", description: "Confidential support for students' mental health and personal wellbeing." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "Resources", "href": "/resources"}, {"label": "Counselling Center"}]}
        eyebrow="Campus Resources"
        title="Counselling Center"
        sub="Confidential support for students' mental health and personal wellbeing."
      />
      <SubpageLayout group="Resources" current="/resources/counselling-center">
          <p>The Counselling Centre, run in close association with the Department of Psychology, offers students a safe, confidential space to talk through academic stress, personal challenges and wellbeing concerns.</p>
          <h2>Support offered</h2>
          <ul>
            <li>One-on-one confidential counselling sessions</li>
            <li>Support for academic stress, anxiety and personal difficulties</li>
            <li>Guided referrals for specialised support when needed</li>
            <li>Awareness sessions and workshops on mental health and wellbeing</li>
          </ul>
      </SubpageLayout>
    </>
  );
}
