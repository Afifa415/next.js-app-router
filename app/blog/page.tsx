import Link from "next/link";

const sampleSlugs = ["react", "nextjs-app-router", "css-grid"];

export default function BlogPage() {
  return (
    <div>
      <h1>Blog</h1>
      <p>Sample posts (try any slug in the URL, e.g. /blog/anything):</p>
      <ul className="link-list">
        {sampleSlugs.map((slug) => (
          <li key={slug}>
            <Link href={`/blog/${slug}`}>/blog/{slug}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
