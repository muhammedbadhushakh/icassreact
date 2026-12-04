import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FacultyProfile from "@/components/FacultyProfile";
import { departments, faculty, facultyBySlug, isPlaceholder } from "@/lib/faculty";

// Every faculty profile is pre-rendered at build time; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return faculty.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const person = facultyBySlug(slug);
  if (!person) return {};
  const dept = departments[person.dept];
  const title = `${person.name} — ${dept.label} Faculty`;
  const who = isPlaceholder(person) ? person.role : `${person.name}, ${person.role}`;
  const description = `${who}, ${dept.fullName} at Ilahia College of Arts & Science.`;
  return { title, description, openGraph: { title: `${title} — Ilahia College of Arts & Science`, description } };
}

export default async function FacultyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const person = facultyBySlug(slug);
  if (!person) notFound();
  return <FacultyProfile person={person} />;
}
