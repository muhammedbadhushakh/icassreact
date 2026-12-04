import Link from "next/link";

export default function TopBar() {
  return (
    <div className="bg-[#1e3a5f] text-white/80 text-[11px] font-medium uppercase tracking-widest">
      <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 sm:gap-6">
          <a href="https://erp.ilahiacollege.edu.in" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
            ERP Login
          </a>
          <Link href="/contact" className="hover:text-white transition-colors hidden sm:inline">Contact</Link>
          <Link href="/alumni" className="hover:text-white transition-colors hidden sm:inline">Alumni</Link>
          <Link href="/careers" className="hover:text-white transition-colors hidden sm:inline">Careers</Link>
        </div>
        <div className="flex items-center gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-[#B6FF00]"></span>
          <span className="truncate">Admissions Open 2026-27</span>
        </div>
      </div>
    </div>
  );
}
