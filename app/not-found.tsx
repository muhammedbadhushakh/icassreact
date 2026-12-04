import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-[#1e3a5f] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="font-serif text-4xl lg:text-5xl text-white mb-4">Page not found</h1>
        <p className="text-white/80 max-w-2xl mx-auto leading-relaxed mb-8">The page you are looking for does not exist or has moved.</p>
        <Link href="/" className="inline-flex items-center justify-center rounded-full bg-[#B6FF00] px-8 py-3 text-sm font-semibold text-[#1e3a5f]">
          Back to Home
        </Link>
      </div>
    </section>
  );
}
