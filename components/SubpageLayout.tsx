import Link from "next/link";
import { navItems } from "@/lib/nav";

type Props = {
  /** Nav group whose links populate the sidebar, e.g. "About". */
  group: string;
  /** Route of the current page, used to highlight it in the sidebar. */
  current: string;
  children: React.ReactNode;
};

export default function SubpageLayout({ group, current, children }: Props) {
  const links = navItems.find((n) => n.label === group)?.children ?? [];
  return (
    <section className="ic-content-section">
      <div className="ic-content-grid">
        <div className="ic-prose">{children}</div>
        <div>
          <div className="ic-sidebar-card">
            <h3>{group}</h3>
            <ul>
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={l.href === current ? "is-current" : ""}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="ic-cta-card">
            <h3>Have a question?</h3>
            <p>Reach out to our admissions team for help with programmes, fees or campus visits.</p>
            <Link href="/contact">Contact Us</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
