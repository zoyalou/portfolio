import Link from "next/link";
import { site } from "@/data/site";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

export default function Home() {
  const featured = projects.slice(0, 3);

  return (
    <div>
      <section className="py-12">
        <h1 className="text-4xl font-bold">{site.name}</h1>
        <p className="mt-4 max-w-xl text-lg">{site.tagline}</p>
        <div className="mt-6 flex gap-4">
          <Link href="/work" className="rounded border px-4 py-2">View my work</Link>
          <Link href="/about" className="rounded border px-4 py-2">About me</Link>
        </div>
      </section>

      <section>
        <h2 className="mb-6 text-2xl font-semibold">Featured work</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {featured.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>
    </div>
  );
}