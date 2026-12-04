/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "Policy Document — About",
  description: "The institutional policies that guide governance, welfare and academic operations at Ilahia College.",
  openGraph: { title: "Policy Document — About — Ilahia College of Arts & Science", description: "The institutional policies that guide governance, welfare and academic operations at Ilahia College." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "About", "href": "/about"}, {"label": "Policy Document"}]}
        eyebrow="About Ilahia"
        title="Policy Document"
        sub="The institutional policies that guide governance, welfare and academic operations at Ilahia College."
      />
      <SubpageLayout group="About" current="/about/policy-document">
          <p>Ilahia College maintains a set of formally adopted policy documents that govern various aspects of institutional functioning, ensuring transparency, fairness and accountability across all processes.</p>
          <h2>Policies currently in force</h2>
          <ul>
            <li>Anti-Ragging Policy</li>
            <li>Grievance Redressal Policy</li>
            <li>Equal Opportunity & Anti-Discrimination Policy</li>
            <li>Sexual Harassment Prevention (ICC) Policy</li>
            <li>Green Campus & Environment Policy</li>
            <li>Research & Intellectual Property Rights (IPR) Policy</li>
            <li>Examination and Assessment Policy</li>
            <li>Scholarship and Financial Assistance Policy</li>
          </ul>
          <p>Copies of individual policy documents are available from the administrative office on request and are periodically reviewed by the Governing Council and IQAC.</p>
      </SubpageLayout>
    </>
  );
}
