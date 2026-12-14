"use client";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";
import { crumbsFor } from "@/lib/crumbs";

const Leaf = createContext<string | null>(null);
const SetLeaf = createContext<(leaf: string | null) => void>(() => {});

export function CrumbsProvider({ children }: { children: React.ReactNode }) {
  const [leaf, setLeaf] = useState<string | null>(null);
  return (
    <SetLeaf.Provider value={setLeaf}>
      <Leaf.Provider value={leaf}>{children}</Leaf.Provider>
    </SetLeaf.Provider>
  );
}

/** A screen names the last part of the breadcrumb: a job code, a person, the chosen view. */
export function useCrumb(leaf: string | null | undefined) {
  const set = useContext(SetLeaf);
  useEffect(() => {
    set(leaf ?? null);
    return () => set(null);
  }, [leaf, set]);
}

export function Breadcrumbs() {
  const { section, page } = crumbsFor(usePathname(), useContext(Leaf));
  return (
    <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-2 text-sm">
      <span className={`truncate ${page ? "text-mute" : "font-medium text-ink"}`}>{section}</span>
      {page && (
        <>
          <span aria-hidden className="text-edge">
            /
          </span>
          <span aria-current="page" className="truncate font-medium text-ink">
            {page}
          </span>
        </>
      )}
    </nav>
  );
}
