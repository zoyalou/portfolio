import Link from "next/link";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/work/${project.slug}`} className="block rounded border p-4">
      <div className="mb-4 aspect-[4/3] w-full bg-gray-200" />
      <h3 className="font-semibold">{project.title}</h3>
      <p className="mt-1 text-sm">{project.summary}</p>
    </Link>
  );
}