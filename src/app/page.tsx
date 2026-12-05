import { SearchForm } from "@/components/search-form";

export default function Home() {
  return (
    <main className="search-page">
      <section className="search-card" aria-label="Buscador ISWIW">
        <div className="brand" aria-label="ISWIW">
          <span className="brand-i">I</span>
          <span className="brand-s">S</span>
          <span className="brand-w">W</span>
          <span className="brand-iw">IW</span>
        </div>
        <p className="tagline">I Search What I Want</p>
        <SearchForm />
        <p className="provider-note">Búsqueda web impulsada por Brave Search.</p>
      </section>
    </main>
  );
}
