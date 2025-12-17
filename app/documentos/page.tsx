import Link from "next/link";
import { documents } from "@/lib/documents";

export const metadata = {
  title: "Documentos | ASOTINTAL",
};

export default function DocumentosPage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 pb-16 pt-12 sm:px-8">
      <header className="space-y-3">
        <div className="inline-flex items-center rounded-full border border-brand-accent/20 bg-brand-accent/5 px-3 py-1 text-xs font-medium text-brand-accent-hover">
          Transparencia
        </div>
        <h1 className="text-3xl font-bold text-brand-primary sm:text-4xl">Documentos y soportes</h1>
        <p className="max-w-3xl text-lg text-neutral-600 leading-relaxed">
          Descarga los oficios, conceptos y peticiones radicadas ante DANE, Superservicios, Alcaldía y otras
          entidades. Los archivos provienen del repositorio original y se sirven sin modificaciones.
        </p>
      </header>

      <section className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-neutral-200">
        <div className="grid grid-cols-1 bg-brand-surface px-4 py-3 text-xs font-semibold uppercase tracking-wider text-neutral-500 sm:grid-cols-5">
          <span className="sm:col-span-3">Título</span>
          <span>Tipo</span>
          <span>Descarga</span>
        </div>
        <div className="divide-y divide-neutral-100">
          {documents.map((doc) => (
            <div key={doc.path} className="grid grid-cols-1 items-center gap-2 px-4 py-4 text-sm transition hover:bg-brand-surface sm:grid-cols-5 sm:gap-4">
              <span className="font-medium text-brand-primary sm:col-span-3">{doc.title}</span>
              <span className="inline-flex w-fit rounded bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-600">{doc.type}</span>
              <Link
                href={doc.path}
                className="inline-flex w-fit items-center font-medium text-brand-accent hover:text-brand-accent-hover hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Descargar
                <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </Link>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}