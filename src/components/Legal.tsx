import type { ReactNode } from "react";
import { canShow, Ph } from "@/lib/placeholder";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <article className="pb-24 pt-32 md:pt-40">
      <div className="container-x max-w-3xl">
        <p className="eyebrow mb-4">Legal</p>
        <h1 className="text-4xl font-semibold md:text-5xl">{title}</h1>
        {canShow(updated) && (
          <p className="mt-3 text-sm text-mute-2">
            Last updated <Ph>{updated}</Ph>
          </p>
        )}
        <div className="mt-10 space-y-8 leading-relaxed text-mute [&_a]:text-sky [&_a]:underline [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-white [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">
          {children}
        </div>
      </div>
    </article>
  );
}
