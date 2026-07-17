export default function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = params;

  return (
    <div>
      <h1>Blog Post</h1>
      <p>This page reads the dynamic route segment from the URL.</p>
      <div className="param-box">Blog: {slug}</div>
    </div>
  );
}
