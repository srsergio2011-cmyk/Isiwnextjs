import "server-only";

export type SearchCategory = "web" | "news";
export type SafeSearch = "off" | "moderate" | "strict";

export type SearchResult = {
  title: string;
  url: string;
  description: string;
};

const RESULTS_PER_PAGE = 10;
const MAX_PAGES = 10;

export async function searchBrave({
  query,
  page,
  category,
  safeSearch,
}: {
  query: string;
  page: number;
  category: SearchCategory;
  safeSearch: SafeSearch;
}): Promise<SearchResult[]> {
  const apiKey = process.env.BRAVE_SEARCH_API_KEY;
  if (!apiKey) {
    throw new Error(
      "Falta configurar BRAVE_SEARCH_API_KEY. Añade tu clave en el archivo .env.local.",
    );
  }

  const endpoint = category === "news" ? "news/search" : "web/search";
  const url = new URL(`https://api.search.brave.com/res/v1/${endpoint}`);
  url.searchParams.set("q", query);
  url.searchParams.set("count", String(RESULTS_PER_PAGE));
  url.searchParams.set("offset", String(page - 1));
  url.searchParams.set("safesearch", safeSearch);

  let response: Response;
  try {
    response = await fetch(url, {
      headers: { "X-Subscription-Token": apiKey, Accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
  } catch {
    throw new Error("No se pudo conectar con el proveedor de búsqueda. Inténtalo de nuevo.");
  }

  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      throw new Error("La clave de búsqueda no es válida o no tiene acceso a este servicio.");
    }
    if (response.status === 429) {
      throw new Error("Se alcanzó el límite de consultas del proveedor. Inténtalo más tarde.");
    }
    throw new Error("El proveedor de búsqueda no está disponible en este momento.");
  }

  const data: unknown = await response.json();
  const payload = data as {
    web?: { results?: Array<{ title?: string; url?: string; description?: string }> };
    news?: { results?: Array<{ title?: string; url?: string; description?: string }> };
  };
  const results = category === "news" ? payload.news?.results : payload.web?.results;

  return (results ?? [])
    .filter((result) => Boolean(result.title && result.url))
    .map((result) => ({
      title: result.title!,
      url: result.url!,
      description: result.description ?? "Sin descripción disponible.",
    }))
    .slice(0, RESULTS_PER_PAGE);
}

export function clampPage(page: number): number {
  return Math.min(Math.max(page, 1), MAX_PAGES);
}

export function hasNextPage(resultCount: number, page: number): boolean {
  return page < MAX_PAGES && resultCount === RESULTS_PER_PAGE;
}
