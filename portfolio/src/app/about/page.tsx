import { site } from "@/data/site";

export default function AboutPage() {
  return (
    <div className="grid gap-10 md:grid-cols-3">
      <div className="aspect-square w-full bg-gray-200" />
      <div className="space-y-4 md:col-span-2">
        <h1 className="text-4xl font-bold">About me</h1>
        <p>Hi, I'm {site.name}. A short paragraph about who you are goes here.</p>

        <h2 className="pt-4 text-2xl font-semibold">What I'm looking for</h2>
        <p>Your professional aspirations go here.</p>

        <h2 className="pt-4 text-2xl font-semibold">Education</h2>
        <p>Your school, major and expected graduation date go here.</p>

        <p className="pt-4">
          Contact me at <a href={`mailto:${site.email}`} className="underline">{site.email}</a>.
        </p>
      </div>
    </div>
  );
}