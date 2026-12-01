import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-12">
      <h1 className="text-4xl font-bold">Page not found</h1>
      <p className="mt-3">That page doesn't exist.</p>
      <Link href="/" className="mt-6 inline-block underline">Back to home</Link>
    </div>
  );
}