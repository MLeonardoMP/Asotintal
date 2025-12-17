"use client";

import { useEffect, useState, FormEvent } from "react";

type Status = { type: "idle" | "loading" | "success" | "error"; message?: string };

export default function ApoyaPage() {
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [barrio, setBarrio] = useState("");
  const [status, setStatus] = useState<Status>({ type: "idle" });
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/supporters")
      .then((r) => r.json())
      .then((data) => setCount(data?.count ?? 0))
      .catch(() => setCount(null));
  }, []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus({ type: "loading" });
    try {
      const res = await fetch("/api/supporters", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, telefono, barrio }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error || "No se pudo registrar tu apoyo");
      }

      setStatus({ type: "success", message: "¡Gracias por apoyar!" });
      setNombre("");
      setTelefono("");
      setBarrio("");

      // Refresh counter
      const fresh = await fetch("/api/supporters").then((r) => r.json());
      setCount(fresh?.count ?? count);
    } catch (err) {
      setStatus({ type: "error", message: (err as Error).message });
    }
  };

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-8 px-4 pb-16 pt-12 sm:px-8">
      <header className="space-y-3">
        <div className="inline-flex items-center rounded-full border border-brand-accent/20 bg-brand-accent/5 px-3 py-1 text-xs font-medium text-brand-accent-hover">
          Participación
        </div>
        <h1 className="text-3xl font-bold text-brand-primary sm:text-4xl">Apoya la causa</h1>
        <p className="text-lg text-neutral-600 leading-relaxed">
          Deja tus datos para respaldar la audiencia pública y la defensa del comercio de barrio. Solo
          mostraremos tu nombre y barrio en los conteos públicos; el teléfono se usa para coordinación interna.
        </p>
        <div className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-brand-primary shadow-sm ring-1 ring-neutral-200">
          <span className="flex h-2 w-2 rounded-full bg-green-500"></span>
          Apoyos registrados: <span className="font-bold">{count ?? "–"}</span>
        </div>
      </header>

      <form onSubmit={submit} className="space-y-5 rounded-2xl bg-white p-8 shadow-lg ring-1 ring-black/5">
        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-brand-primary" htmlFor="nombre">
            Nombre completo
          </label>
          <input
            id="nombre"
            name="nombre"
            required
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-900 outline-none transition focus:border-brand-accent focus:bg-white focus:ring-2 focus:ring-brand-accent/20"
            placeholder="Ej. Ana Pérez"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-brand-primary" htmlFor="telefono">
            Teléfono
          </label>
          <input
            id="telefono"
            name="telefono"
            required
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-900 outline-none transition focus:border-brand-accent focus:bg-white focus:ring-2 focus:ring-brand-accent/20"
            placeholder="Celular de contacto"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-brand-primary" htmlFor="barrio">
            Barrio
          </label>
          <input
            id="barrio"
            name="barrio"
            required
            value={barrio}
            onChange={(e) => setBarrio(e.target.value)}
            className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-900 outline-none transition focus:border-brand-accent focus:bg-white focus:ring-2 focus:ring-brand-accent/20"
            placeholder="Ej. Prados de Castilla"
          />
        </div>

        <button
          type="submit"
          disabled={status.type === "loading"}
          className="mt-2 inline-flex w-full items-center justify-center rounded-xl bg-brand-primary px-4 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-brand-secondary hover:shadow-lg hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:shadow-md"
        >
          {status.type === "loading" ? (
            <span className="flex items-center gap-2">
              <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Enviando...
            </span>
          ) : (
            "Enviar apoyo"
          )}
        </button>

        {status.type === "success" && (
          <div className="rounded-lg bg-emerald-50 p-4 text-sm font-medium text-emerald-800 ring-1 ring-emerald-200">
            <p className="flex items-center gap-2">
              <svg className="h-5 w-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              {status.message}
            </p>
          </div>
        )}
        {status.type === "error" && (
          <div className="rounded-lg bg-red-50 p-4 text-sm font-medium text-red-800 ring-1 ring-red-200">
            <p className="flex items-center gap-2">
              <svg className="h-5 w-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              {status.message}
            </p>
          </div>
        )}
      </form>
    </main>
  );
}