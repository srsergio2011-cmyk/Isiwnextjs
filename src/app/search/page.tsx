import Link from "next/link";
import { redirect } from "next/navigation";
import { SearchForm } from "@/components/search-form";
import {
  clampPage,
  hasNextPage,
  searchBrave,
  type SafeSearch,
  type SearchCategory,
} from "@/lib/brave-search";

type SearchParams = Promise<{
  q?: string;
  page?: string;
  category?: string;
  safe?: string;
}>;

export default async function SearchPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const query = params.q?.trim().slice(0, 200) ?? "";
  if (!query) redirect("/");

  const pageNumber = Number.parseInt(params.page ?? "1", 10);
  const page = clampPage(Number.isFinite(pageNumber) ? pageNumber : 1);
  const category: SearchCategory = params.category === "news" ? "news" : "web";
  const safeSearch: SafeSearch =
    params.safe === "off" || params.safe === "strict" ? params.safe : "moderate";

  let results = [] as Awaited<ReturnType<typeof searchBrave>>;
  let error: string | null = null;
  try {
    results = await searchBrave({ query, page, category, safeSearch });
  } catch (reason) {
    error = reason instanceof Error ? reason.message : "Ocurrió un error inesperado.";
  }

  function pageUrl(targetPage: number) {
    const nextParams = new URLSearchParams({
      q: query,
      page: String(targetPage),
      category,
      safe: safeSearch,
    });
    return `/search?${nextParams.toString()}`;
  }

  return (
    <main className="results-page">
      <header className="results-header">
        <Link href="/" className="small-brand" aria-label="Inicio ISWIW">ISWIW</Link>
        <SearchForm query={query} category={category} safeSearch={safeSearch} compact />
      </header>

      <section className="results" aria-live="polite">
        <p className="result-count">
          {error ? "No se pudieron cargar los resultados" : `Resultados para “${query}”`}
          {!error && <span> · {category === "news" ? "Noticias" : "Web"} · Página {page}</span>}
        </p>

        {error ? (
          <div className="notice error-notice" role="alert">
            <h2>Error al buscar</h2>
            <p>{error}</p>
            <p>Comprueba tu configuración y vuelve a intentarlo.</p>
          </div>
        ) : results.length > 0 ? (
          <>
            {results.map((result) => (
              <article className="result" key={result.url}>
                <a href={result.url} target="_blank" rel="noopener noreferrer">
                  <span className="result-url">{result.url}</span>
                  <h2>{result.title}</h2>
                </a>
                <p>{result.description}</p>
              </article>
            ))}
            <nav className="pagination" aria-label="Paginación de resultados">
              {page > 1 ? <Link href={pageUrl(page - 1)}>← Anterior</Link> : <span />}
              {hasNextPage(results.length, page) ? <Link href={pageUrl(page + 1)}>Siguiente →</Link> : null}
            </nav>
          </>
        ) : (
          <div className="notice no-results">
            <h2>No se encontraron resultados</h2>
            <p>Prueba con otros términos o cambia los filtros de búsqueda.</p>
          </div>
        )}
        <p className="provider-note">Resultados proporcionados por Brave Search.</p>
      </section>
    </main>
  );
}
