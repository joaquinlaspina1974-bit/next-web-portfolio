import Image from "next/image";
import Link from "next/link";
import type { DemoSite } from "@/data/demoSites";

const cutStyles = [
  {
    name: "Fade",
    detail: "Degradado limpio, nuca precisa y laterales al ras.",
  },
  {
    name: "Clasico",
    detail: "Tijera, raya natural y terminacion prolija.",
  },
  {
    name: "Barba marcada",
    detail: "Perfil definido, navaja y cierre con balsamo.",
  },
  {
    name: "Texturado",
    detail: "Movimiento, volumen controlado y producto justo.",
  },
];

function BarberButton({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: string;
  variant?: "primary" | "secondary";
}) {
  const base =
    "inline-flex min-h-12 items-center justify-center border px-5 py-3 text-sm font-black uppercase tracking-[0.14em] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4";

  return (
    <a
      href={href}
      className={
        variant === "primary"
          ? `${base} border-[#c58a44] bg-[#c58a44] text-[#080808] hover:border-white hover:bg-white`
          : `${base} border-white/24 text-white hover:border-[#c58a44] hover:text-[#d7a05a]`
      }
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  );
}

export function NorteBarberLanding({ site }: { site: DemoSite }) {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#090909] text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#090909]/94 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link href={`/${site.slug}`} className="font-black uppercase leading-none tracking-[0.08em] text-white">
            Norte
            <span className="ml-2 text-[#c58a44]">Barber</span>
          </Link>
          <nav className="hidden items-center gap-5 text-[11px] font-black uppercase tracking-[0.18em] text-white/66 sm:flex">
            <a href="#servicios" className="hover:text-[#d7a05a]">
              Servicios
            </a>
            <a href="#cortes" className="hover:text-[#d7a05a]">
              Estilos
            </a>
            <a href="#reserva" className="hover:text-[#d7a05a]">
              Ubicacion
            </a>
          </nav>
          <BarberButton href={site.whatsapp}>Reservar turno</BarberButton>
        </div>
      </header>

      <section id="inicio" className="relative isolate min-h-[calc(92svh-56px)] overflow-hidden border-b border-white/10">
        <Image
          src={site.image}
          alt={site.imageAlt}
          fill
          priority
          loading="eager"
          sizes="100vw"
          className="object-cover opacity-[.58]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#090909_0%,rgba(9,9,9,.92)_34%,rgba(9,9,9,.42)_72%,rgba(9,9,9,.88)_100%)]" />
        <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,.055)_0,rgba(255,255,255,.055)_1px,transparent_1px,transparent_112px)]" />
        <div className="relative mx-auto grid min-h-[calc(92svh-56px)] max-w-6xl items-end gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[0.92fr_0.48fr]">
          <div className="max-w-4xl">
            <p className="mb-4 max-w-max border border-[#c58a44]/55 px-3 py-2 text-[11px] font-black uppercase tracking-[0.22em] text-[#d7a05a]">
              {site.eyebrow}
            </p>
            <h1 className="font-[Impact,Arial_Black,sans-serif] text-5xl uppercase leading-[0.88] tracking-normal text-white sm:text-7xl lg:text-8xl">
              Cortes precisos. Turnos simples.
            </h1>
            <p className="mt-5 max-w-xl text-base font-semibold leading-7 text-white/76 sm:text-lg">
              Corte, barba y terminacion con detalle. Reservas directas por WhatsApp.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <BarberButton href={site.whatsapp}>Agendar turno</BarberButton>
              <BarberButton href="#servicios" variant="secondary">
                Ver servicios
              </BarberButton>
            </div>
          </div>
          <div className="border-l-4 border-[#c58a44] bg-[#0d0d0d]/82 p-5 shadow-2xl shadow-black/40">
            <p className="text-[11px] font-black uppercase tracking-[0.24em] text-[#d7a05a]">Hoy en agenda</p>
            <p className="mt-4 text-3xl font-black uppercase leading-none">30 a 60 min</p>
            <p className="mt-3 text-sm leading-6 text-white/64">Entrás, definís el servicio y salís listo.</p>
          </div>
        </div>
      </section>

      <section id="servicios" className="border-b border-white/10 bg-[#111111] px-4 py-10 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.24em] text-[#d7a05a]">Servicios y precios</p>
              <h2 className="mt-2 font-[Impact,Arial_Black,sans-serif] text-4xl uppercase leading-none sm:text-5xl">
                Elegi el corte. Reservá.
              </h2>
            </div>
            <p className="max-w-xs text-sm font-semibold leading-6 text-white/58">Valores ficticios desde. Confirmacion por WhatsApp.</p>
          </div>
          <div className="divide-y divide-white/10 border-y border-white/10">
            {site.services.map((service) => (
              <article key={service.title} className="grid gap-3 py-4 sm:grid-cols-[0.42fr_1fr_auto] sm:items-center">
                <div>
                  <p className="text-[11px] font-black uppercase tracking-[0.18em] text-[#6f7b55]">{service.meta}</p>
                  <h3 className="mt-1 text-2xl font-black uppercase">{service.title}</h3>
                </div>
                <p className="text-sm font-medium leading-6 text-white/64">{service.description}</p>
                <p className="text-2xl font-black text-[#d7a05a] sm:text-right">{service.price}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="cortes" className="border-b border-white/10 bg-[#080808]">
        <div className="mx-auto grid max-w-6xl lg:grid-cols-[0.62fr_1fr]">
          <div className="relative min-h-[340px] border-r border-white/10">
            <Image
              src={site.image}
              alt="Silla, herramientas y espejo de barberia urbana"
              fill
              loading="eager"
              sizes="(min-width: 1024px) 460px, 100vw"
              className="object-cover opacity-72"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/30" />
            <p className="absolute bottom-5 left-5 max-w-xs font-[Impact,Arial_Black,sans-serif] text-5xl uppercase leading-none">
              Estilo de calle.
            </p>
          </div>
          <div className="grid sm:grid-cols-2">
            {cutStyles.map((style, index) => (
              <article key={style.name} className="min-h-40 border-b border-white/10 p-5 sm:border-l">
                <p className="text-5xl font-black text-[#c58a44]">0{index + 1}</p>
                <h3 className="mt-8 text-2xl font-black uppercase">{style.name}</h3>
                <p className="mt-2 text-sm font-medium leading-6 text-white/58">{style.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="reserva" className="bg-[#10100f] px-4 py-10 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-6 border border-white/10 bg-[#090909] p-5 sm:p-7 lg:grid-cols-[1fr_0.7fr] lg:items-end">
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.24em] text-[#d7a05a]">Reserva rapida</p>
            <h2 className="mt-3 font-[Impact,Arial_Black,sans-serif] text-4xl uppercase leading-none sm:text-6xl">
              Reservá tu lugar y salí listo.
            </h2>
            <p className="mt-4 max-w-xl text-base font-semibold leading-7 text-white/64">
              Mandá servicio, día y horario posible. Te confirmamos turno y duración.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <BarberButton href={site.whatsapp}>Reservar por WhatsApp</BarberButton>
              <BarberButton href={site.instagram} variant="secondary">
                Instagram
              </BarberButton>
            </div>
          </div>
          <div className="grid gap-3 text-sm font-bold text-white/78">
            <div className="border-l-4 border-[#c58a44] bg-white/[0.04] p-4">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#d7a05a]">Ubicacion</p>
              <p className="mt-2">{site.address}</p>
            </div>
            <div className="border-l-4 border-[#6f7b55] bg-white/[0.04] p-4">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#d7a05a]">Horario</p>
              <p className="mt-2">{site.hours}</p>
            </div>
          </div>
        </div>
        <footer className="mx-auto mt-5 flex max-w-6xl flex-col gap-2 border-t border-white/10 pt-5 text-xs font-black uppercase tracking-[0.16em] text-white/48 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-white">Norte Barber Studio</p>
          <p>{site.neighborhood} / Corte y barba</p>
          <a href={site.whatsapp} className="text-[#d7a05a]" target="_blank" rel="noopener noreferrer">
            Reservar
          </a>
        </footer>
      </section>
    </main>
  );
}
