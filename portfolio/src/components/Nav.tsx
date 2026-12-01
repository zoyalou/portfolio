import Link from "next/link";
import { site } from "@/data/site";

export default function Nav() {
  return (
    <header className="border-b">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-semibold">
          {site.name}
        </Link>
        <ul className="flex gap-6">
          <li><Link href="/work">Work</Link></li>
          <li><Link href="/about">About</Link></li>
          <li>
            <a href={site.resume} target="_blank" rel="noopener noreferrer">
              Resume
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}