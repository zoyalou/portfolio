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

      <section>
        <h2 className="text-2xl font-semibold">Problem</h2>
        <p className="mt-2">{project.details.problem}</p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">Process</h2>
        <ul className="mt-2 list-disc space-y-2 pl-6">
          {project.details.process.map((step) => <li key={step}>{step}</li>)}
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">Solution</h2>
        <ul className="mt-2 list-disc space-y-2 pl-6">
          {project.details.solution.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">Outcome</h2>
        <p className="mt-2">{project.details.outcome}</p>
      </section>
    </article>
  );
}