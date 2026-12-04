import Link from "next/link";
import { departments, facultyAlt, facultyByDept } from "@/lib/faculty";

const DEFAULT_NOTE = "Faculty photos shown are placeholder avatars — replace with actual faculty photographs.";

export default function FacultySection({ dept }: { dept: string }) {
  const people = facultyByDept(dept);
  const d = departments[dept];
  return (
    <section className="ic-content-section ic-faculty-section">
      <span className="ic-faculty-eyebrow">Our Team</span>
      <h2 className="font-serif text-2xl lg:text-3xl text-[#1e3a5f] mt-2 mb-8">Faculty — {d.label}</h2>
      <div className="ic-faculty-grid">
        {people.map((p) => (
          <Link key={p.slug} className="ic-faculty-card" href={`/departments/${p.slug}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="ic-faculty-photo" src={p.photo} alt={facultyAlt(p)} loading="lazy" />
            <div className="ic-faculty-name">{p.name}</div>
            <div className="ic-faculty-role">{p.role}</div>
          </Link>
        ))}
      </div>
      <p className="ic-faculty-note">{d.note ?? DEFAULT_NOTE}</p>
    </section>
  );
}
