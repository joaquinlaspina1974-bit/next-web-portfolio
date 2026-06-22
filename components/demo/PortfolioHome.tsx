import Link from "next/link";
import { demoSites, getDemoPath, type DemoSite, type DemoSlug } from "@/data/demoSites";

const demoOrder: DemoSlug[] = ["norte-barber-studio", "bruma-cafe", "casa-oliva", "luma-skin"];

const demoLabels: Record<DemoSlug, { length: string; rubro: string }> = {
  "norte-barber-studio": {
    length: "Short landing",
    rubro: "Barberia urbana",
  },
  "bruma-cafe": {
    length: "Medium landing",
    rubro: "Cafeteria de autor",
  },
  "casa-oliva": {
    length: "Long landing",
    rubro: "Deco y bazar",
  },
  "luma-skin": {
    length: "Premium landing",
    rubro: "Estetica facial",
  },
};

function orderedDemos() {
  return demoOrder
    .map((slug) => demoSites.find((site) => site.slug === slug))
    .filter((site): site is DemoSite => Boolean(site));
}

export function PortfolioHome() {
  const demos = orderedDemos();

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f8fbff] text-[#0f172a]">
      <section className="border-b border-[#d9e4f2] bg-[#08111f] px-4 py-16 text-white sm:px-6 lg:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_0.48fr] lg:items-end">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.24em] text-[#67e8f9]">Next.Web portfolio</p>
            <h1 className="mt-5 max-w-4xl text-4xl font-black leading-tight tracking-tight sm:text-6xl">
              Landing pages profesionales para negocios locales
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              Demos conceptuales para mostrar estilos, estructuras y niveles de profundidad posibles antes de crear una web real para un cliente.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href="#demos"
                className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#2563eb] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#1d4ed8]"
              >
                Ver demos
              </a>
              <a
                href="https://wa.me/5491140249463"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-md border border-white/20 px-5 py-3 text-sm font-bold text-white transition hover:border-[#67e8f9] hover:text-[#67e8f9]"
              >
                Solicitar una landing
              </a>
            </div>
          </div>
          <div className="border border-white/12 bg-white/[0.04] p-5">
            <p className="text-sm font-semibold leading-7 text-slate-300">
              Cada demo vive en su propia ruta. Esta home funciona como indice del portfolio, no como una quinta landing ni como una pagina madre con las demos mezcladas.
            </p>
          </div>
        </div>
      </section>

      <section id="demos" className="px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-[#2563eb]">Demos navegables</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-[#0f172a] sm:text-4xl">Cuatro ejemplos, cuatro rutas independientes.</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-slate-600">
              Tarjetas simples para entrar a cada landing individual sin replicar sus secciones internas.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {demos.map((site) => {
              const labels = demoLabels[site.slug];

              return (
                <article key={site.slug} className="flex min-h-full flex-col border border-[#d9e4f2] bg-white p-5 shadow-sm">
                  <div className="mb-5 h-1 w-12 rounded-full bg-[#7c3aed]" />
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-[#2563eb]">{labels.length}</p>
                  <h3 className="mt-3 text-2xl font-black leading-tight text-[#0f172a]">{site.name}</h3>
                  <dl className="mt-4 space-y-2 text-sm text-slate-600">
                    <div>
                      <dt className="inline font-bold text-slate-900">Categoria: </dt>
                      <dd className="inline">{site.category}</dd>
                    </div>
                    <div>
                      <dt className="inline font-bold text-slate-900">Rubro: </dt>
                      <dd className="inline">{labels.rubro}</dd>
                    </div>
                  </dl>
                  <p className="mt-4 flex-1 text-sm leading-6 text-slate-600">{site.shortDescription}</p>
                  <Link
                    href={getDemoPath(site)}
                    className="mt-6 inline-flex min-h-11 items-center justify-center rounded-md bg-[#0f172a] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#2563eb]"
                  >
                    Ver demo
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 pb-12 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 border border-[#d9e4f2] bg-[#0f172a] p-6 text-white sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#67e8f9]">Next.Web</p>
            <p className="mt-2 max-w-2xl text-lg font-bold leading-7">
              Una landing clara, rapida y alineada al negocio puede convertir visitas en consultas reales.
            </p>
          </div>
          <a
            href="https://wa.me/5491140249463"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-md bg-[#67e8f9] px-5 py-3 text-sm font-black text-[#08111f] transition hover:bg-white"
          >
            Contactar por WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
}
