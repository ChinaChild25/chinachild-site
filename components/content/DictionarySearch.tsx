"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import SearchField from "@/components/forms/SearchField";

// Local search box for a single HSK level page. Pushes ?q= to the URL.
export default function DictionarySearch({
  basePath,
  placeholder,
  initialQuery,
}: {
  basePath: string;
  placeholder: string;
  initialQuery: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [value, setValue] = useState(initialQuery);
  const [pending, startTransition] = useTransition();

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    if (value.trim()) params.set("q", value.trim());
    else params.delete("q");
    const queryString = params.toString();
    startTransition(() => {
      router.replace(queryString ? `${basePath}?${queryString}` : basePath);
    });
  }

  return (
    <form
      role="search"
      onSubmit={submit}
      className="flex w-full max-w-2xl items-center gap-2"
      aria-label="Поиск по словам уровня"
    >
      <SearchField
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder={placeholder}
        aria-label="Запрос поиска"
      />
      <button type="submit" className="btn-pill btn-ink" disabled={pending}>
        {pending ? "…" : "Найти"}
      </button>
    </form>
  );
}
