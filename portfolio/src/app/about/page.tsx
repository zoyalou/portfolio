import Image from "next/image";
import { site, about } from "@/data/site";

export default function AboutPage() {
  return (
    <div className="grid gap-10 md:grid-cols-3">
      <div className="relative aspect-square w-full overflow-hidden bg-gray-200">
        <Image
          src={about.photo}
          alt={about.photoAlt}
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover"
          priority
        />
      </div>

      <div className="space-y-4 md:col-span-2">
        <h1 className="text-4xl font-bold">About me</h1>

        {about.intro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}

        <h2 className="pt-4 text-2xl font-semibold">What I'm looking for</h2>
        <p>{about.looking}</p>

        <h2 className="pt-4 text-2xl font-semibold">Education</h2>
        <p>
          {about.education.school}
          <br />
          {about.education.degree}
          <br />
          {about.education.graduation}
        </p>

        <h2 className="pt-4 text-2xl font-semibold">Contact</h2>
        <p>
          <a href={`mailto:${site.email}`} className="underline">
            {site.email}
          </a>
        </p>
      </div>
    </div>
  );
}