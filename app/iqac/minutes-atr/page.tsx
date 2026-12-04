/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "Minutes & ATR — IQAC",
  description: "Records of IQAC meetings and the actions taken in response to them.",
  openGraph: { title: "Minutes & ATR — IQAC — Ilahia College of Arts & Science", description: "Records of IQAC meetings and the actions taken in response to them." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "IQAC", "href": "/iqac"}, {"label": "Minutes & ATR"}]}
        eyebrow="Internal Quality Assurance Cell"
        title="Minutes & ATR"
        sub="Records of IQAC meetings and the actions taken in response to them."
      />
      <SubpageLayout group="IQAC" current="/iqac/minutes-atr">
          <p>Minutes of Meetings and Action Taken Reports (ATR) document the discussions, decisions and follow-up actions from each IQAC meeting, ensuring accountability and continuity in the College's quality assurance processes.</p>
          <ul>
            <li>Meeting minutes recorded for every IQAC session held during the academic year</li>
            <li>Agenda items spanning academics, infrastructure, student welfare and feedback</li>
            <li>Action Taken Reports tracking implementation of decisions from prior meetings</li>
            <li>Periodic review to ensure recommendations translate into real improvements</li>
          </ul>
      </SubpageLayout>
    </>
  );
}
