"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import type { SafeSearch, SearchCategory } from "@/lib/brave-search";

export function SearchForm({
  query = "",
  category = "web",
  safeSearch = "moderate",
  compact = false,
}: {
  query?: string;
  category?: SearchCategory;
  safeSearch?: SafeSearch;
  compact?: boolean;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const q = String(form.get("q") ?? "").trim();
    if (!q) return;

    const params = new URLSearchParams({
      q,
      category: String(form.get("category") ?? "web"),
      safe: String(form.get("safe") ?? "moderate"),
    });
    setLoading(true);
    router.push(`/search?${params.toString()}`);
    window.setTimeout(() => setLoading(false), 8000);
  }

  return (
    <form onSubmit={submit} className={compact ? "results-search" : "search-form"}>
      <label className="sr-only" htmlFor={compact ? "results-query" : "query"}>
        Buscar en la web
      </label>
      <input
        id={compact ? "results-query" : "query"}
        name="q"
        type="search"
        placeholder="¿Qué quieres buscar?"
        defaultValue={query}
        maxLength={200}
        autoComplete="off"
        required
      />
      <label className="sr-only" htmlFor={compact ? "results-category" : "category"}>
        Categoría
      </label>
      <select
        id={compact ? "results-category" : "category"}
        name="category"
        defaultValue={category}
        aria-label="Categoría de búsqueda"
      >
        <option value="web">Web</option>
        <option value="news">Noticias</option>
      </select>
      <label className="sr-only" htmlFor={compact ? "results-safe" : "safe"}>
        Búsqueda segura
      </label>
      <select
        id={compact ? "results-safe" : "safe"}
        name="safe"
        defaultValue={safeSearch}
        aria-label="Búsqueda segura"
      >
        <option value="off">SafeSearch: desactivado</option>
        <option value="moderate">SafeSearch: moderado</option>
        <option value="strict">SafeSearch: estricto</option>
      </select>
      <button type="submit" disabled={loading}>
        {loading ? "Buscando…" : "Buscar"}
      </button>
      <span className="sr-only" aria-live="polite">
        {loading ? "Buscando resultados" : ""}
      </span>
    </form>
  );
}
