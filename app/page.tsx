import Link from "next/link";

export default function HomePage() {
  return (
    <div>
      <h1>Welcome to MyApp</h1>
      <p>
        This is a small demo app built to explore the Next.js App Router:
        folder-based routing, shared layouts, a nested layout, and dynamic
        routes.
      </p>

      <div className="card">
        <h2>Explore the routes</h2>
        <ul className="link-list">
          <li><Link href="/about">/about</Link></li>
          <li><Link href="/contact">/contact</Link></li>
          <li><Link href="/services">/services</Link></li>
          <li><Link href="/blog">/blog</Link></li>
          <li><Link href="/blog/react">/blog/react (dynamic)</Link></li>
          <li><Link href="/students">/students</Link></li>
          <li><Link href="/students/25">/students/25 (dynamic)</Link></li>
        </ul>
      </div>
    </div>
  );
}
