import Image from "next/image";
import Link from "next/link";
import type { DemoSite } from "@/data/demoSites";

const atmosphereNotes = [
  "Barra a la vista",
  "Pasteleria simple",
  "Mesas con luz natural",
];

const brumaSectionImages = {
  experience: "/images/demos/bruma-cafe/bruma-experiencia.png",
  ritual: "/images/demos/bruma-cafe/bruma-ritual.png",
};

function BrumaButton({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: string;
  variant?: "primary" | "secondary";
}) {
  const base =
    "inline-flex min-h-11 items-center justify-center rounded-full px-5 py-3 text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4";

  return (
    <a
      href={href}
      className={
        variant === "primary"
          ? `${base} bg-[#7a4727] text-[#fffaf3] hover:bg-[#4a2d1c]`
          : `${base} border border-[#cdb391] text-[#4a2d1c] hover:border-[#7a4727] hover:text-[#7a4727]`
      }
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  );
}

export function BrumaCafeLanding({ site }: { site: DemoSite }) {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#fff8ed] text-[#2e1b12]">
      <header className="sticky top-0 z-50 border-b border-[#ead7bd] bg-[#fff8ed]/92 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link href={`/${site.slug}`} className="font-serif text-2xl leading-none text-[#2e1b12]">
            Bruma Cafe
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-semibold text-[#7c604c] md:flex">
            <a href="#experiencia" className="hover:text-[#7a4727]">
              Experiencia
            </a>
            <a href="#carta" className="hover:text-[#7a4727]">
              Carta
            </a>
            <a href="#visita" className="hover:text-[#7a4727]">
              Visita
            </a>
          </nav>
          <BrumaButton href="#carta">Ver carta</BrumaButton>
        </div>
      </header>

      <section id="inicio" className="px-4 pb-12 pt-8 sm:px-6 lg:pb-16">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
          <div className="order-2 lg:order-1">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9b6235]">{site.eyebrow}</p>
            <h1 className="mt-5 max-w-2xl font-serif text-5xl font-normal leading-[0.98] text-[#2e1b12] sm:text-7xl">
              Cafe de especialidad para bajar un cambio.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-[#745743]">
              Pasteleria simple, cafe bien preparado y un espacio para quedarse.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <BrumaButton href="#carta">Ver carta</BrumaButton>
              <BrumaButton href="#experiencia" variant="secondary">
                Conocer el espacio
              </BrumaButton>
            </div>
          </div>
          <div className="relative order-1 min-h-[420px] overflow-hidden rounded-t-[12rem] border border-[#ead7bd] bg-[#f3dfc1] shadow-2xl shadow-[#7a4727]/10 sm:min-h-[560px] lg:order-2">
            <Image
              src={site.image}
              alt={site.imageAlt}
              fill
              priority
              loading="eager"
              sizes="(min-width: 1024px) 660px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section id="experiencia" className="px-4 py-12 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-8 border-y border-[#ead7bd] py-10 lg:grid-cols-[1fr_0.72fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9b6235]">Experiencia del lugar</p>
            <h2 className="mt-4 max-w-2xl font-serif text-4xl font-normal leading-tight sm:text-5xl">
              Un cafe de barrio con atencion al detalle.
            </h2>
            <div className="mt-6 max-w-2xl space-y-4 text-base leading-8 text-[#745743]">
              <p>
                La barra abre temprano, la luz entra suave y el aroma a cafe recien molido marca el ritmo de la manana.
              </p>
              <p>
                Es un lugar para pasar rapido por un flat white o quedarse un rato mas con algo dulce sobre la mesa.
              </p>
            </div>
          </div>
          <div className="relative min-h-[360px] overflow-hidden rounded-b-[8rem] rounded-t-sm bg-[#ead7bd]">
            <Image
              src={brumaSectionImages.experience}
              alt="Cafe y pasteleria servidos en una mesa de cafeteria"
              fill
              loading="eager"
              sizes="(min-width: 1024px) 430px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section id="carta" className="px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9b6235]">Carta breve</p>
              <h2 className="mt-3 font-serif text-4xl font-normal leading-tight sm:text-5xl">Lo simple, bien hecho.</h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-[#745743]">Cafe de especialidad, pasteleria de todos los dias y salados para acompanar la pausa.</p>
          </div>
          <div className="divide-y divide-[#ead7bd] border-y border-[#d8bd96]">
            {site.services.map((item) => (
              <article key={item.title} className="grid gap-2 py-4 sm:grid-cols-[0.55fr_1fr_auto] sm:items-baseline">
                <h3 className="font-serif text-2xl text-[#2e1b12]">{item.title}</h3>
                <p className="text-sm leading-6 text-[#745743]">{item.description}</p>
                <p className="text-sm font-bold text-[#7a4727] sm:text-right">{item.price}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="ritual" className="bg-[#f5e7d0] px-4 py-14 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="relative min-h-[390px] overflow-hidden rounded-r-[10rem] bg-[#d8bd96]">
            <Image
              src={brumaSectionImages.ritual}
              alt="Barra de cafe con preparacion y detalles de cafeteria de especialidad"
              fill
              loading="eager"
              sizes="(min-width: 1024px) 520px, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9b6235]">Ritual y ambiente</p>
            <h2 className="mt-4 font-serif text-4xl font-normal leading-tight sm:text-5xl">Molienda justa, horno cerca y musica baja.</h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-[#745743]">
              Cada taza se prepara con una receta clara: buen grano, tiempo cuidado y una pasteleria chica que cambia con la temporada.
            </p>
            <div className="mt-7 space-y-3">
              {atmosphereNotes.map((note) => (
                <p key={note} className="border-l border-[#b98758] pl-4 font-serif text-2xl text-[#4a2d1c]">
                  {note}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="visita" className="px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.82fr] lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9b6235]">Visita</p>
              <h2 className="mt-4 max-w-2xl font-serif text-4xl font-normal leading-tight sm:text-5xl">
                Para pasar rapido o quedarse un rato mas.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-[#745743]">
                Escribinos para consultar la carta del dia, reservar una mesa chica o pedir algo para llevar.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <BrumaButton href={site.whatsapp}>Escribir por WhatsApp</BrumaButton>
                <BrumaButton href={site.instagram} variant="secondary">
                  Instagram
                </BrumaButton>
              </div>
            </div>
            <div className="border border-[#ead7bd] bg-[#fffdf8] p-6">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9b6235]">Direccion</p>
              <p className="mt-3 text-xl font-bold text-[#2e1b12]">{site.address}</p>
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.22em] text-[#9b6235]">Horarios</p>
              <p className="mt-3 text-lg leading-7 text-[#745743]">{site.hours}</p>
            </div>
          </div>
          <footer className="mt-10 border-t border-[#ead7bd] pt-5 text-sm text-[#745743] sm:flex sm:items-center sm:justify-between">
            <p className="font-serif text-2xl text-[#2e1b12]">Bruma Cafe</p>
            <p className="mt-2 sm:mt-0">Cafe de especialidad y pasteleria de barrio.</p>
          </footer>
        </div>
      </section>
    </main>
  );
}
