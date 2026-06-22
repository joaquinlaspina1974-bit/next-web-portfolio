import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { DemoSite } from "@/data/demoSites";

const categories = [
  { name: "Cocina", note: "Vajilla, tablas y detalles para la mesa diaria.", src: "/images/demos/casa-oliva/categoria-cocina.png", size: "lg:row-span-2", position: "object-center", overlay: "from-[#1c130d]/94 via-[#30271f]/52 to-transparent" },
  { name: "Deco", note: "Floreros, objetos y piezas para armar rincones.", src: "/images/demos/casa-oliva/categoria-deco.png", size: "", position: "object-center", overlay: "from-[#1c130d]/90 via-[#30271f]/42 to-transparent" },
  { name: "Textil", note: "Mantas, individuales y texturas suaves.", src: "/images/demos/casa-oliva/categoria-textil.png", size: "", position: "object-center", overlay: "from-[#1c130d]/96 via-[#30271f]/58 to-transparent" },
  { name: "Bano", note: "Sets simples para ordenar y sumar calma.", src: "/images/demos/casa-oliva/categoria-bano.png", size: "", position: "object-center", overlay: "from-[#1c130d]/96 via-[#30271f]/58 to-transparent" },
  { name: "Regalos", note: "Combinaciones listas para quedar bien.", src: "/images/demos/casa-oliva/categoria-regalos.png", size: "", position: "object-center", overlay: "from-[#1c130d]/92 via-[#30271f]/48 to-transparent" },
  { name: "Aromas", note: "Velas, difusores y pequenos rituales.", src: "/images/demos/casa-oliva/categoria-aromas.png", size: "lg:col-span-2", position: "object-center", overlay: "from-[#1c130d]/96 via-[#30271f]/54 to-transparent" },
];

const products = [
  { name: "Taza de ceramica artesanal", category: "Mesa", price: "$8.900", src: "/images/demos/casa-oliva/producto-taza.png", position: "object-center" },
  { name: "Bandeja de madera", category: "Cocina", price: "$15.400", src: "/images/demos/casa-oliva/producto-bandeja.png", position: "object-center" },
  { name: "Vela aromatica", category: "Aromas", price: "$7.200", src: "/images/demos/casa-oliva/producto-vela.png", position: "object-center" },
  { name: "Manta tejida", category: "Textil", price: "$28.000", src: "/images/demos/casa-oliva/producto-manta.png", position: "object-center" },
  { name: "Set de bano", category: "Bano", price: "$22.000", src: "/images/demos/casa-oliva/producto-bano.png", position: "object-center" },
  { name: "Florero oliva", category: "Deco", price: "$18.600", src: "/images/demos/casa-oliva/producto-florero.png", position: "object-center" },
];

const rooms = [
  { title: "Cocina calida", text: "Ceramica, madera clara y textiles simples.", src: "/images/demos/casa-oliva/categoria-cocina.png", span: "lg:col-span-2", position: "object-center", overlay: "from-[#1c130d]/90 via-[#30271f]/36 to-transparent" },
  { title: "Living natural", text: "Mantas, fibras y objetos bajos para sumar textura.", src: "/images/demos/casa-oliva/categoria-textil.png", span: "", position: "object-center", overlay: "from-[#1c130d]/94 via-[#30271f]/46 to-transparent" },
  { title: "Bano simple", text: "Piezas chicas para ordenar sin recargar.", src: "/images/demos/casa-oliva/categoria-bano.png", span: "", position: "object-center", overlay: "from-[#1c130d]/96 via-[#30271f]/50 to-transparent" },
  { title: "Mesa para regalar", text: "Sets faciles de combinar y envolver.", src: "/images/demos/casa-oliva/categoria-regalos.png", span: "lg:col-span-2", position: "object-center", overlay: "from-[#1c130d]/92 via-[#30271f]/40 to-transparent" },
];

const imageTextShadow: CSSProperties = {
  textShadow: "0 2px 14px rgba(24, 16, 10, 0.72), 0 1px 3px rgba(24, 16, 10, 0.75)",
};

const purchaseSteps = [
  "Elegis el producto o categoria.",
  "Consultas por WhatsApp o Instagram.",
  "Confirmamos disponibilidad.",
  "Coordinamos envio o retiro.",
];

const trustItems = [
  "Envios en CABA y GBA",
  "Retiro por showroom",
  "Cambios a coordinar",
  "Atencion por WhatsApp",
  "Productos seleccionados",
];

function CasaButton({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: string;
  variant?: "primary" | "secondary" | "light";
}) {
  const base =
    "inline-flex min-h-12 items-center justify-center rounded-full px-5 py-3 text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4";

  return (
    <a
      href={href}
      className={
        variant === "primary"
          ? `${base} bg-[#556b3f] text-[#fffdf7] hover:bg-[#354529]`
          : variant === "light"
            ? `${base} border border-[#fffaf0]/55 bg-[#fffaf0] text-[#30271f] hover:border-[#d8c39f] hover:bg-[#d8c39f]`
            : `${base} border border-[#cdbb9f] text-[#3a3027] hover:border-[#556b3f] hover:text-[#556b3f]`
      }
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  );
}

function ProductImage({
  src,
  alt,
  position,
  priority = false,
}: {
  src: string;
  alt: string;
  position: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      loading="eager"
      unoptimized
      sizes="(min-width: 1024px) 33vw, 100vw"
      className={`object-cover ${position}`}
    />
  );
}

export function CasaOlivaLanding({ site }: { site: DemoSite }) {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#fbf4e8] text-[#30271f]">
      <header className="sticky top-0 z-50 border-b border-[#e2d2b9] bg-[#fbf4e8]/92 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link href={`/${site.slug}`} className="font-serif text-2xl leading-none text-[#30271f]">
            Casa Oliva
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-semibold text-[#74614d] lg:flex">
            <a href="#categorias" className="hover:text-[#556b3f]">Categorias</a>
            <a href="#productos" className="hover:text-[#556b3f]">Productos</a>
            <a href="#inspiracion" className="hover:text-[#556b3f]">Inspiracion</a>
            <a href="#comprar" className="hover:text-[#556b3f]">Comprar</a>
          </nav>
          <CasaButton href={site.whatsapp}>Consultar por WhatsApp</CasaButton>
        </div>
      </header>

      <section id="inicio" className="px-4 py-8 sm:px-6 lg:py-12">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[0.78fr_1.22fr] lg:items-stretch">
          <div className="flex flex-col justify-center rounded-[2rem] bg-[#f1dfc4] p-6 sm:p-8">
            <p className="max-w-max rounded-full bg-[#fffaf0] px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#8d5f3a]">
              Temporada hogar
            </p>
            <h1 className="mt-5 max-w-xl font-serif text-5xl font-normal leading-[1.02] text-[#30271f] sm:text-7xl">
              Objetos simples para hacer mas calido tu hogar.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-[#74614d]">
              Deco, bazar y regalos elegidos con detalle para disfrutar o regalar.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <CasaButton href={site.whatsapp}>Consultar por WhatsApp</CasaButton>
              <CasaButton href="#categorias" variant="secondary">Ver categorias</CasaButton>
            </div>
          </div>
          <div className="grid min-h-[560px] gap-4 sm:grid-cols-[1fr_0.48fr]">
            <div className="relative overflow-hidden rounded-[2rem] bg-[#e2d2b9]">
              <ProductImage src="/images/demos/casa-oliva/categoria-cocina.png" alt={site.imageAlt} position="object-center" priority />
            </div>
            <div className="grid gap-4">
              <div className="relative overflow-hidden rounded-[2rem] bg-[#e2d2b9]">
                <ProductImage src="/images/demos/casa-oliva/producto-florero.png" alt="Detalle de florero y objetos para el hogar" position="object-center" priority />
              </div>
              <div className="rounded-[2rem] bg-[#6f7d52] p-5 text-[#fffaf0]">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#e9d9bd]">Seleccion</p>
                <p className="mt-12 font-serif text-3xl leading-tight">Piezas para vestir la casa con calma y estilo.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="categorias" className="px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="max-w-xl font-serif text-4xl font-normal leading-tight sm:text-6xl">Categorias para mirar, elegir y combinar.</h2>
            <p className="max-w-md border-l border-[#b89468] pl-4 text-base font-semibold leading-7 text-[#5f4b3a]">
              Bloques grandes para recorrer la tienda como una vidriera de hogar.
            </p>
          </div>
          <div className="grid auto-rows-[260px] gap-4 md:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <article key={category.name} className={`group relative overflow-hidden rounded-[1.5rem] bg-[#e2d2b9] ${category.size}`}>
                <ProductImage src={category.src} alt={`Categoria ${category.name} de Casa Oliva`} position={category.position} />
                <div className={`absolute inset-0 bg-gradient-to-t ${category.overlay}`} />
                <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#1c130d]/54 via-[#1c130d]/18 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-[#fffaf0] md:p-6">
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-[#f4dfbd]" style={imageTextShadow}>Categoria</p>
                  <h3 className="mt-2 font-serif text-[2.4rem] leading-none" style={imageTextShadow}>{category.name}</h3>
                  <p className="mt-3 max-w-sm text-base font-bold leading-6 text-[#fffaf0]" style={imageTextShadow}>{category.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="productos" className="bg-[#fffaf0] px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#8d5f3a]">Productos destacados</p>
              <h2 className="mt-3 font-serif text-4xl font-normal leading-tight sm:text-6xl">Piezas listas para consultar.</h2>
            </div>
            <CasaButton href={site.whatsapp} variant="secondary">Consultar disponibilidad</CasaButton>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <article key={product.name} className={`overflow-hidden rounded-[1.4rem] border border-[#e2d2b9] bg-[#fbf4e8] ${index === 1 || index === 4 ? "lg:translate-y-8" : ""}`}>
                <div className="relative aspect-[4/5] bg-[#e2d2b9]">
                  <ProductImage src={product.src} alt={product.name} position={product.position} />
                </div>
                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8d5f3a]">{product.category}</p>
                  <h3 className="mt-2 font-serif text-2xl leading-tight">{product.name}</h3>
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <p className="text-base font-black text-[#556b3f]">{product.price}</p>
                    <a href={site.whatsapp} className="text-[0.95rem] font-black text-[#6f4727] underline decoration-[#b89468] decoration-2 underline-offset-4 transition hover:text-[#556b3f] hover:decoration-[#556b3f]" target="_blank" rel="noopener noreferrer">
                      Consultar
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="inspiracion" className="px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 grid gap-4 lg:grid-cols-[0.8fr_1fr] lg:items-end">
            <h2 className="font-serif text-4xl font-normal leading-tight sm:text-6xl">Inspiracion por ambientes.</h2>
            <p className="max-w-xl text-sm leading-7 text-[#74614d]">
              Ideas visuales para imaginar como conviven las piezas: mesa, living, bano y regalos.
            </p>
          </div>
          <div className="grid auto-rows-[300px] gap-4 lg:grid-cols-3">
            {rooms.map((room) => (
              <article key={room.title} className={`relative overflow-hidden rounded-[1.8rem] bg-[#e2d2b9] ${room.span}`}>
                <ProductImage src={room.src} alt={room.title} position={room.position} />
                <div className={`absolute inset-0 bg-gradient-to-t ${room.overlay}`} />
                <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#1c130d]/48 via-[#1c130d]/16 to-transparent" />
                <div className="absolute bottom-0 left-0 max-w-md p-6 text-[#fffaf0]">
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-[#f1dfc4]" style={imageTextShadow}>Ambiente</p>
                  <h3 className="mt-2 font-serif text-4xl leading-none" style={imageTextShadow}>{room.title}</h3>
                  <p className="mt-3 text-base font-bold leading-6 text-[#fffaf0]" style={imageTextShadow}>{room.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="comprar" className="bg-[#efe0c8] px-4 py-14 sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.64fr_1fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#8d5f3a]">Como comprar</p>
            <h2 className="mt-3 font-serif text-4xl font-normal leading-tight sm:text-6xl">Elegis, consultas y coordinamos.</h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-[#74614d]">
              Sin vueltas: te ayudamos a confirmar stock, combinar piezas y resolver envio o retiro.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {purchaseSteps.map((step, index) => (
              <div key={step} className="rounded-[1.25rem] bg-[#fffaf0] p-5">
                <p className="font-serif text-5xl text-[#9b6b45]">0{index + 1}</p>
                <p className="mt-8 text-lg font-bold leading-7">{step}</p>
              </div>
            ))}
          </div>
          <div className="lg:col-start-2">
            <CasaButton href={site.whatsapp}>Consultar disponibilidad</CasaButton>
          </div>
        </div>
      </section>

      <section id="confianza" className="px-4 py-12 sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:items-stretch">
          <div className="relative min-h-[420px] overflow-hidden rounded-[2rem] bg-[#e2d2b9]">
            <ProductImage src="/images/demos/casa-oliva/categoria-regalos.png" alt="Productos seleccionados para envio y retiro" position="object-center" />
          </div>
          <div className="rounded-[2rem] bg-[#6f7d52] p-6 text-[#fffaf0] sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#e9d9bd]">Envios, retiro y confianza</p>
            <h2 className="mt-4 font-serif text-4xl font-normal leading-tight sm:text-5xl">Comprar lindo tambien puede ser simple.</h2>
            <div className="mt-7 grid gap-3">
              {trustItems.map((item) => (
                <p key={item} className="rounded-full border border-[#fffaf0]/20 px-4 py-3 text-sm font-bold text-[#fffaf0]/86">
                  {item}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contacto" className="px-4 pb-10 pt-6 sm:px-6">
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-[#30271f] p-6 text-[#fffaf0] sm:p-8">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#d8c39f]">Instagram, contacto y cierre</p>
              <h2 className="mt-4 max-w-2xl font-serif text-4xl font-normal leading-tight sm:text-6xl">
                Consultanos por disponibilidad y te ayudamos a elegir.
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-[#fffaf0]/72">
                Seguinos para ver novedades, combinaciones y piezas que entran por temporada.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <CasaButton href={site.whatsapp}>Escribir por WhatsApp</CasaButton>
                <CasaButton href={site.instagram} variant="light">Ver Instagram</CasaButton>
              </div>
            </div>
            <div className="rounded-[1.5rem] border border-[#fffaf0]/14 p-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#d8c39f]">Showroom</p>
              <p className="mt-3 text-xl font-bold">{site.address}</p>
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-[#d8c39f]">Horario</p>
              <p className="mt-3 text-sm leading-6 text-[#fffaf0]/72">{site.hours}</p>
            </div>
          </div>
          <footer className="mt-10 border-t border-[#fffaf0]/12 pt-5 text-sm text-[#fffaf0]/60 sm:flex sm:items-center sm:justify-between">
            <p className="font-serif text-2xl text-[#fffaf0]">Casa Oliva</p>
            <p className="mt-2 sm:mt-0">Deco, bazar y regalos para una casa con vida.</p>
          </footer>
        </div>
      </section>
    </main>
  );
}
