import type { Metadata } from "next";
import Link from "next/link";
import { ClientVideoCards } from "@/components/ui/ClientVideoCards";
import { MORE_CLIENTS } from "@/lib/clients";

export const metadata: Metadata = { title: "More clients | Alphamax" };

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-neutral-950 px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="text-sm font-light text-neutral-400 hover:text-white">
          Back to home
        </Link>
        <h1 className="mb-12 mt-8 text-4xl font-light tracking-tight text-white md:text-6xl">
          More celebrations
        </h1>
        <ClientVideoCards
          stories={MORE_CLIENTS}
          className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start md:gap-8"
          itemClassNames={[
            "w-full md:col-span-7",
            "w-5/6 justify-self-end md:col-span-5 md:mt-24 md:w-full",
            "w-11/12 md:col-span-8 md:col-start-3 md:mt-8 md:w-full",
          ]}
        />
      </div>
    </main>
  );
}
