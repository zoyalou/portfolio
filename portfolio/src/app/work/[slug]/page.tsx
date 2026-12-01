import { notFound } from "next/navigation";
import Link from "next/link";
import { projects } from "@/data/projects";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <article className="space-y-8">
      <Link href="/work">← All work</Link>

      <header>
        <h1 className="text-4xl font-bold">{project.title}</h1>
        <p className="mt-3 text-lg">{project.summary}</p>
        <dl className="mt-6 grid gap-4 sm:grid-cols-3">
          <div><dt className="font-semibold">Role</dt><dd>{project.role}</dd></div>
          <div><dt className="font-semibold">Timeline</dt><dd>{project.timeline}</dd></div>
          <div><dt className="font-semibold">Tools</dt><dd>{project.tools.join(", ")}</dd></div>
        </dl>
      </header>

      <div className="aspect-video w-full bg-gray-200" />

      {["Problem", "Process", "Solution", "Outcome"].map((heading) => (
        <section key={heading}>
          <h2 className="text-2xl font-semibold">{heading}</h2>
          <p className="mt-2">Content coming soon.</p>
        </section>
      ))}
    </article>
  );
}