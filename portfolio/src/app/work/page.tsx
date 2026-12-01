import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

export default function WorkPage() {
  const design = projects.filter((p) => p.category === "design");
  const frontend = projects.filter((p) => p.category === "frontend");

  return (
    <div className="space-y-16">
      <h1 className="text-4xl font-bold">Work</h1>

      <section id="design">
        <h2 className="mb-6 text-2xl font-semibold">Product Design</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {design.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>

      <section id="frontend">
        <h2 className="mb-6 text-2xl font-semibold">Frontend</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {frontend.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>
    </div>
  );
}