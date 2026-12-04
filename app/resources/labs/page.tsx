/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "Labs — Resources",
  description: "Hi-tech computer, cyber forensic, psychology and language labs supporting hands-on learning.",
  openGraph: { title: "Labs — Resources — Ilahia College of Arts & Science", description: "Hi-tech computer, cyber forensic, psychology and language labs supporting hands-on learning." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "Resources", "href": "/resources"}, {"label": "Labs"}]}
        eyebrow="Campus Resources"
        title="Labs"
        sub="Hi-tech computer, cyber forensic, psychology and language labs supporting hands-on learning."
      />
      <SubpageLayout group="Resources" current="/resources/labs">
          <p>Ilahia College maintains a range of well-equipped laboratories that give students direct, hands-on exposure to the practical side of their programmes, supervised by experienced lab staff and faculty.</p>
          <h2>Labs on campus</h2>
          <ul>
            <li>Hi-Tech Computer Lab — programming, networking and software practicals</li>
            <li>Cyber Forensic Lab — supporting the BSc Cyber Forensic programme</li>
            <li>Psychology Lab — experiments, assessments and behavioural studies</li>
            <li>Language Lab — spoken English and communication skills practice</li>
          </ul>
      </SubpageLayout>
    </>
  );
}
