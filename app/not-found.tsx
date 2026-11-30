import Link from "next/link";
import { notFound } from "@/content/site";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-content-center gap-4 p-6 text-center">
      <h1 className="text-3xl font-bold">{notFound.title}</h1>
      <Link href="/" className="font-bold text-brand-700 underline">
        {notFound.back}
      </Link>
    </main>
  );
}
