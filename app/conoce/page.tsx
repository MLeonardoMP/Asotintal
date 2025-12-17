export const metadata = {
  title: "Conoce la problemática | ASOTINTAL",
};

export default function ConocePage() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-4 pb-24 pt-16 sm:gap-12 sm:px-8">
      <header className="space-y-4">
        <div className="inline-flex items-center rounded-full border border-brand-accent/20 bg-brand-accent/5 px-3 py-1 text-xs font-medium text-brand-accent-hover">
          Contexto y Gestión
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-brand-primary sm:text-5xl">
          Defensa del Comercio Barrial
        </h1>
        <p className="text-xl text-neutral-600 leading-relaxed max-w-3xl">
          ASOTINTAL nace para proteger a más de 100 familias que dependen del comercio de bajo impacto en Prados de Castilla IV, frente a la incertidumbre jurídica sobre el uso del suelo y la clasificación de servicios públicos.
        </p>
      </header>

      {/* Antecedentes */}
      <section className="grid gap-8 md:grid-cols-2">
        <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-neutral-200">
          <h2 className="text-xl font-bold text-brand-primary mb-4">El Origen</h2>
          <p className="text-neutral-600 leading-relaxed">
            Desde hace más de 20 años, diversos inmuebles en la parte exterior de la urbanización han consolidado un comercio vecinal que abastece a la comunidad. Sin embargo, la falta de claridad en la clasificación (residencial vs. comercial) ha generado preocupación sobre la sostenibilidad de estos negocios.
          </p>
        </div>
        <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-neutral-200">
          <h2 className="text-xl font-bold text-brand-primary mb-4">Nuestra Acción</h2>
          <p className="text-neutral-600 leading-relaxed">
            En alianza con ACOPI, hemos elevado derechos de petición y solicitado audiencias públicas para exigir claridad a entidades como la Superservicios, DANE, SDP y la Alcaldía, buscando garantías para el ejercicio comercial formal y justo.
          </p>
        </div>
      </section>

      {/* Marco Normativo */}
      <section className="rounded-2xl bg-brand-surface p-8 md:p-10">
        <div className="flex items-start gap-4">
          <div className="hidden md:flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-primary text-white">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
            </svg>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-brand-primary">Marco Normativo Clave</h2>
            <p className="text-neutral-700">
              Nuestra defensa se fundamenta en la distinción técnica entre estratificación y clasificación de uso:
            </p>
            <ul className="grid gap-4 sm:grid-cols-2">
              <li className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-neutral-100">
                <strong className="block text-brand-primary mb-1">Estratificación (SDP/DANE)</strong>
                <span className="text-sm text-neutral-600">Instrumento para asignar subsidios. Es competencia distrital y se basa en metodologías técnicas del DANE.</span>
              </li>
              <li className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-neutral-100">
                <strong className="block text-brand-primary mb-1">Clasificación de Uso (Prestador)</strong>
                <span className="text-sm text-neutral-600">Determina la tarifa (Residencial/Comercial). Depende del uso real del inmueble verificado mediante visitas técnicas (Ley 142/1994).</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Línea de Tiempo */}
      <section>
        <h2 className="flex items-center gap-3 text-2xl font-bold text-brand-primary mb-8">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-accent text-white text-sm">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </span>
          Cronología de Gestión
        </h2>
        <div className="relative border-l-2 border-neutral-200 ml-4 space-y-10 pb-4">
          
          {/* Hito 1 */}
          <div className="relative pl-10">
            <span className="absolute -left-[9px] top-2 h-4 w-4 rounded-full border-2 border-white bg-brand-accent shadow-sm ring-2 ring-brand-accent/20"></span>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
              <span className="text-sm font-bold text-brand-accent uppercase tracking-wider">27 Feb 2025</span>
              <span className="hidden sm:block h-px flex-1 bg-neutral-100 mx-4"></span>
            </div>
            <h3 className="text-lg font-bold text-brand-primary mt-1">Constitución de ASOTINTAL</h3>
            <p className="text-neutral-600 mt-2">
              Se formaliza la asociación con la aprobación de estatutos y elección de junta directiva, consolidando la voz de los comerciantes.
            </p>
          </div>

          {/* Hito 2 */}
          <div className="relative pl-10">
            <span className="absolute -left-[9px] top-2 h-4 w-4 rounded-full border-2 border-white bg-neutral-400"></span>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
              <span className="text-sm font-bold text-neutral-500 uppercase tracking-wider">Abril 2024/2025</span>
              <span className="hidden sm:block h-px flex-1 bg-neutral-100 mx-4"></span>
            </div>
            <h3 className="text-lg font-bold text-brand-primary mt-1">Acción Legal y Audiencia</h3>
            <p className="text-neutral-600 mt-2">
              Radicación de Derechos de Petición y solicitud de Audiencia Pública a entidades distritales y nacionales para exigir claridad normativa.
            </p>
          </div>

          {/* Hito 3 */}
          <div className="relative pl-10">
            <span className="absolute -left-[9px] top-2 h-4 w-4 rounded-full border-2 border-white bg-neutral-400"></span>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
              <span className="text-sm font-bold text-neutral-500 uppercase tracking-wider">Abril 2025</span>
              <span className="hidden sm:block h-px flex-1 bg-neutral-100 mx-4"></span>
            </div>
            <h3 className="text-lg font-bold text-brand-primary mt-1">Respuestas Oficiales</h3>
            <p className="text-neutral-600 mt-2">
              <strong className="text-brand-primary">Alcaldía Kennedy:</strong> Confirma asistencia a audiencia y detalla programas de apoyo (Kennedy Productiva).<br/>
              <strong className="text-brand-primary">DANE/SDP:</strong> Aclaran competencias sobre estratificación.<br/>
              <strong className="text-brand-primary">Superservicios:</strong> Emite concepto sobre clasificación de usuarios.
            </p>
          </div>

        </div>
      </section>
    </main>
  );
}