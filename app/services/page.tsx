import Link from "next/link";

export default function ServicesPage() {
  return (
    <div>
      <h1>Our Services</h1>
      <p>Pick a service below to learn more.</p>
      <ul className="link-list">
        <li><Link href="/services/web-development">Web Development</Link></li>
        <li><Link href="/services/mobile-development">Mobile Development</Link></li>
        <li><Link href="/services/ui-ux">UI/UX Design</Link></li>
      </ul>
    </div>
  );
}
