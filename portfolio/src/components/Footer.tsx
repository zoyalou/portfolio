import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-6">
        {/* <p>© 2026 {site.name}</p> */}
        <ul className="flex gap-6">
          <li><a href={`mailto:${site.email}`}>Email</a></li>
          <li><a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
          <li><a href={site.resume} target="_blank" rel="noopener noreferrer">Resume</a></li>
        </ul>
      </div>
    </footer>
  );
}