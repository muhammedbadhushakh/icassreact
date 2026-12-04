/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SubpageLayout from "@/components/SubpageLayout";

export const metadata: Metadata = {
  title: "Distinctiveness — IQAC",
  description: "What sets Ilahia College apart — from community engagement to a growing green campus culture.",
  openGraph: { title: "Distinctiveness — IQAC — Ilahia College of Arts & Science", description: "What sets Ilahia College apart — from community engagement to a growing green campus culture." },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{"label": "Home", "href": "/"}, {"label": "IQAC", "href": "/iqac"}, {"label": "Distinctiveness"}]}
        eyebrow="Internal Quality Assurance Cell"
        title="Distinctiveness"
        sub="What sets Ilahia College apart — from community engagement to a growing green campus culture."
      />
      <SubpageLayout group="IQAC" current="/iqac/distinctiveness">
          <p>Alongside its core academic mission, Ilahia College has developed a distinct institutional identity shaped by its location, values and community focus.</p>
          <h2>Areas of distinctiveness</h2>
          <ul>
            <li>A green, hillock campus offering a calm and conducive learning environment</li>
            <li>Strong community outreach through the Department of Social Welfare and NSS-style activities</li>
            <li>Cultural inclusivity reflecting the College's founding trust and regional roots</li>
            <li>Growing emphasis on innovation, entrepreneurship and IPR awareness among students</li>
          </ul>
      </SubpageLayout>
    </>
  );
}
