"use client";
import { Form, Kbd, SearchField } from "@heroui/react";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

/** Header search: finds jobs by code, client, phone, city or reelmaker from any page. Ctrl K jumps to it. */
export function JobSearch() {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        input.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <Form
      role="search"
      className="w-full"
      onSubmit={(e) => {
        e.preventDefault();
        const q = String(new FormData(e.currentTarget).get("q") ?? "").trim();
        router.push(q ? `/jobs?q=${encodeURIComponent(q)}` : "/jobs");
      }}
    >
      <SearchField name="q" aria-label="Search jobs" className="w-full">
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input ref={input} placeholder="Search jobs, clients or reelmakers…" maxLength={80} />
          <SearchField.ClearButton />
          <Kbd className="mr-2 flex-none text-[11px]">
            <Kbd.Content>Ctrl K</Kbd.Content>
          </Kbd>
        </SearchField.Group>
      </SearchField>
    </Form>
  );
}
