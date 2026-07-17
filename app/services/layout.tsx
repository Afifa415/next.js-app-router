import Link from "next/link";

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="services-layout">
      <span className="services-badge">Services Layout</span>
      <nav className="services-nav">
        <Link href="/services">All Services</Link>
        <Link href="/services/web-development">Web Development</Link>
        <Link href="/services/mobile-development">Mobile Development</Link>
        <Link href="/services/ui-ux">UI/UX Design</Link>
      </nav>
      {children}
    </div>
  );
}
