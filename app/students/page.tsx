import Link from "next/link";

const sampleIds = [1, 25, 42];

export default function StudentsPage() {
  return (
    <div>
      <h1>Students</h1>
      <p>Sample students (try any id in the URL, e.g. /students/99):</p>
      <ul className="link-list">
        {sampleIds.map((id) => (
          <li key={id}>
            <Link href={`/students/${id}`}>/students/{id}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
