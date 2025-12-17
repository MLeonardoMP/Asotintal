import Link from "next/link";
import { sql } from "drizzle-orm";
import { db, schema } from "@/lib/db/client";

async function getSupporterCount() {
  if (!db) return 0;
  const [row] = await db.select({ count: sql<number>`count(*)` }).from(schema.supporters);
  return Number(row?.count || 0);
}

export default async function Home() {
  const count = await getSupporterCount();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-4 pb-24 pt-16 sm:gap-16 sm:px-8">
        {/* Hero Section */}
        <section className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="space-y-6 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-sm font-medium text-brand-accent">
              <span className="h-px w-8 bg-brand-accent"></span>
              <span>Defensa del comercio local</span>
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-brand-primary sm:text-6xl lg:text-7xl">
              Unidos por <br />
              <span className="text-neutral-400">Prados de Castilla IV</span>
            </h1>
            <p className="text-xl text-neutral-600 leading-relaxed max-w-lg">
              ASOTINTAL agrupa y representa a los comerciantes para proteger el derecho al trabajo, asegurar condiciones justas y velar por la correcta aplicación de la normativa.
            </p>
            
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/apoya"
                className="inline-flex items-center justify-center rounded-full bg-brand-primary px-8 py-4 text-sm font-medium text-white transition hover:bg-brand-secondary"
              >
                Apoyar ahora
              </Link>
              <Link
                href="/documentos"
                className="inline-flex items-center justify-center rounded-full border border-neutral-200 bg-transparent px-8 py-4 text-sm font-medium text-brand-primary transition hover:bg-neutral-50"
              >
                Ver documentos
              </Link>
            </div>

            <div className="flex items-center gap-6 text-sm text-neutral-500 pt-4">
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-green-500"></div>
                <span>Audiencia: 10/04/2024</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-brand-accent"></div>
                <span>{count} Apoyos registrados</span>
              </div>
            </div>
          </div>
        </section>

        <div className="h-px w-full bg-neutral-100"></div>

        {/* Problem Summary Section */}
        <section className="rounded-2xl bg-brand-surface p-8 md:p-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="md:w-1/3">
              <h2 className="text-2xl font-bold text-brand-primary">Nuestra Gestión</h2>
              <div className="mt-2 h-1 w-12 bg-brand-accent"></div>
            </div>
            <div className="md:w-2/3">
              <p className="text-lg text-neutral-700 leading-relaxed">
                Existe incertidumbre sobre la aplicación de normas de uso y estrato en <strong className="font-semibold text-brand-primary">Prados de Castilla IV</strong>. La falta de criterios técnicos claros pone en riesgo la estabilidad de los pequeños negocios.
              </p>
              <p className="mt-4 text-lg text-neutral-700 leading-relaxed">
                ASOTINTAL actúa como interlocutor ante las entidades para clarificar estas reglas, buscando que se reconozca la naturaleza del comercio vecinal y se garantice su sostenibilidad jurídica y económica.
              </p>
            </div>
          </div>
        </section>

        {/* Cards Grid */}
        <section className="grid gap-8 md:grid-cols-3">
          <div className="group flex flex-col gap-4 rounded-2xl bg-brand-surface p-8 transition hover:bg-neutral-100">
            <div className="h-12 w-12 flex items-center justify-center rounded-full bg-white text-brand-primary shadow-sm ring-1 ring-neutral-100">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-brand-primary">Gestiones</h3>
              <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                Respuestas oficiales de DANE, Alcaldía y Superservicios.
              </p>
            </div>
            <Link href="/documentos" className="mt-auto inline-flex items-center text-sm font-medium text-brand-primary hover:text-brand-accent">
              Abrir repositorio <span className="ml-2">→</span>
            </Link>
          </div>

          <div className="group flex flex-col gap-4 rounded-2xl bg-brand-surface p-8 transition hover:bg-neutral-100">
            <div className="h-12 w-12 flex items-center justify-center rounded-full bg-white text-brand-primary shadow-sm ring-1 ring-neutral-100">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-brand-primary">Participación</h3>
              <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                Suma tu voz para respaldar la audiencia pública.
              </p>
            </div>
            <Link href="/apoya" className="mt-auto inline-flex items-center text-sm font-medium text-brand-primary hover:text-brand-accent">
              Firmar apoyo <span className="ml-2">→</span>
            </Link>
          </div>

          <div className="group flex flex-col gap-4 rounded-2xl bg-brand-surface p-8 transition hover:bg-neutral-100">
            <div className="h-12 w-12 flex items-center justify-center rounded-full bg-white text-brand-primary shadow-sm ring-1 ring-neutral-100">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-brand-primary">Contexto</h3>
              <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                Línea de tiempo, normativa y resumen del caso.
              </p>
            </div>
            <Link href="/conoce" className="mt-auto inline-flex items-center text-sm font-medium text-brand-primary hover:text-brand-accent">
              Ver detalle <span className="ml-2">→</span>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
