"use client";
import { Form, SearchField } from "@heroui/react";
import { useUrlParams } from "@/hooks/shared/url-state/use-url-params";

/** A list's own search box. Enter puts the words in the URL; the API does the searching. */
export function SearchBox({ placeholder, value, param = "q" }: { placeholder: string; value: string; param?: string }) {
  const { set } = useUrlParams();
  return (
    <Form
      role="search"
      className="w-[340px] max-w-full"
      onSubmit={(e) => {
        e.preventDefault();
        set({ [param]: String(new FormData(e.currentTarget).get(param) ?? "").trim() });
      }}
    >
      <SearchField
        key={value}
        name={param}
        defaultValue={value}
        aria-label={placeholder}
        onClear={() => set({ [param]: "" })}
        className="w-full"
      >
        <SearchField.Group className="h-10">
          <SearchField.SearchIcon />
          <SearchField.Input placeholder={placeholder} maxLength={80} />
          <SearchField.ClearButton />
        </SearchField.Group>
      </SearchField>
    </Form>
  );
}
