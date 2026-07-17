export default function StudentPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = params;

  return (
    <div>
      <h1>Student Profile</h1>
      <p>This page reads the dynamic route segment from the URL.</p>
      <div className="param-box">Student ID: {id}</div>
    </div>
  );
}
