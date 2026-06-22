import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { getDemoPath, type DemoSite } from "@/data/demoSites";
import { BrumaCafeLanding } from "@/components/demo/landings/BrumaCafeLanding";
import { CasaOlivaLanding } from "@/components/demo/landings/CasaOlivaLanding";
import { LumaSkinLanding } from "@/components/demo/landings/LumaSkinLanding";
import { NorteBarberLanding } from "@/components/demo/landings/NorteBarberLanding";

function getVariables(site: DemoSite): CSSProperties {
  const { colors, typography } = site.visualSystem;

  return {
    "--demo-bg": colors.background,
    "--demo-surface": colors.surface,
    "--demo-primary": colors.primary,
    "--demo-secondary": colors.secondary,
    "--demo-accent": colors.accent,
    "--demo-text": colors.text,
    "--demo-muted": colors.muted,
    "--demo-border": colors.border,
    "--demo-heading": typography.heading,
    "--demo-body": typography.body,
  } as CSSProperties;
}

function buttonClass(site: DemoSite, kind: "primary" | "secondary" = "primary") {
  const base =
    "inline-flex min-h-12 items-center justify-center px-5 py-3 text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4";

  if (site.visualSystem.buttonStyle === "brutalista") {
    return kind === "primary"
      ? `${base} rounded-none bg-[var(--demo-primary)] text-black hover:bg-white`
      : `${base} rounded-none border border-white/25 text-white hover:border-[var(--demo-primary)]`;
  }

  if (site.visualSystem.buttonStyle === "minimalista") {
    return kind === "primary"
      ? `${base} rounded-full bg-[var(--demo-secondary)] text-white hover:bg-[var(--demo-primary)]`
      : `${base} rounded-full border border-[var(--demo-border)] text-[var(--demo-secondary)] hover:border-[var(--demo-accent)]`;
  }

  if (site.architecture === "catalog-products") {
    return kind === "primary"
      ? `${base} rounded-sm bg-[var(--demo-secondary)] text-white hover:bg-[var(--demo-primary)]`
      : `${base} rounded-sm border border-[var(--demo-border)] text-[var(--demo-secondary)] hover:border-[var(--demo-primary)]`;
  }

  return kind === "primary"
    ? `${base} rounded-bl-2xl rounded-tr-2xl bg-[var(--demo-primary)] text-white hover:bg-[var(--demo-accent)]`
    : `${base} rounded-bl-2xl rounded-tr-2xl border border-[var(--demo-border)] text-[var(--demo-secondary)] hover:border-[var(--demo-primary)]`;
}

function Header({ site, rootHref }: { site: DemoSite; rootHref: string }) {
  const isDark = site.architecture === "direct-service";
  const sectionIds = new Set(site.seccionesActivas.map((section) => section.id));
  const navItems = site.navItems
    .filter((item) => sectionIds.has(item.href.replace("#", "")))
    .slice(0, site.architecture === "direct-service" ? 4 : 5);

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-xl ${
        isDark ? "border-white/10 bg-black/80 text-white" : "border-[var(--demo-border)] bg-[var(--demo-bg)]/90"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href={rootHref} className="font-[family-name:var(--demo-heading)] text-lg font-bold tracking-tight sm:text-xl">
          {site.name}
        </Link>
        <nav className="hidden items-center gap-5 text-sm font-semibold opacity-80 md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a href={site.whatsapp} className={buttonClass(site)} target="_blank" rel="noopener noreferrer">
          {site.primaryCta}
        </a>
      </div>
      <nav className="mx-auto flex max-w-7xl gap-4 overflow-x-auto border-t border-current/10 px-4 py-3 text-xs font-bold uppercase tracking-[0.12em] opacity-80 sm:px-6 md:hidden">
        {navItems.map((item) => (
          <a key={item.href} href={item.href} className="shrink-0">
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

function DetailGrid({ site, compact = false }: { site: DemoSite; compact?: boolean }) {
  const items = [...site.details, { label: "Direccion", value: site.address }, { label: "Horarios", value: site.hours }];

  return (
    <div className={`grid gap-3 ${compact ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
      {items.map((detail) => (
        <div key={detail.label} className="border border-[var(--demo-border)] bg-[var(--demo-surface)] p-5">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--demo-primary)]">{detail.label}</p>
          <p className="mt-4 text-lg font-bold leading-7">{detail.value}</p>
        </div>
      ))}
    </div>
  );
}

function Footer({ site }: { site: DemoSite }) {
  if (site.architecture === "editorial") {
    return (
      <footer className="px-4 pb-8 pt-2 text-center text-sm text-[var(--demo-muted)] sm:px-6">
        <div className="mx-auto max-w-3xl border-t border-[var(--demo-border)] pt-6">
          <p className="font-[family-name:var(--demo-heading)] text-2xl text-[var(--demo-secondary)]">{site.name}</p>
          <p className="mt-2">{site.address}. {site.hours}</p>
        </div>
      </footer>
    );
  }

  if (site.architecture === "direct-service") {
    return (
      <footer className="bg-black px-4 py-5 text-white sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 border-t border-white/10 pt-5 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-[family-name:var(--demo-heading)] text-lg font-black uppercase text-white">{site.name}</p>
          <p>{site.address} / {site.hours}</p>
          <a href={site.whatsapp} className="font-black uppercase tracking-[0.16em] text-[var(--demo-primary)]" target="_blank" rel="noopener noreferrer">
            Reservar
          </a>
        </div>
      </footer>
    );
  }

  if (site.architecture === "premium-professional") {
    return (
      <footer className="px-4 py-10 text-center text-sm text-[var(--demo-muted)] sm:px-6">
        <p className="font-[family-name:var(--demo-heading)] text-2xl text-[var(--demo-secondary)]">{site.name}</p>
        <p className="mx-auto mt-3 max-w-xl leading-7">{site.address}. Turnos con evaluacion previa y agenda cuidada.</p>
      </footer>
    );
  }

  return (
    <footer className="bg-[var(--demo-secondary)] px-4 py-10 text-white sm:px-6">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <p className="font-[family-name:var(--demo-heading)] text-4xl leading-tight">{site.name}</p>
          <p className="mt-3 max-w-md text-sm leading-6 text-white/68">{site.tagline}</p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--demo-accent)]">Tienda</p>
          <p className="mt-3 text-sm leading-6 text-white/72">{site.address}<br />{site.hours}</p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--demo-accent)]">Compra</p>
          <a href={site.whatsapp} className="mt-3 inline-block text-sm font-bold text-white underline underline-offset-4" target="_blank" rel="noopener noreferrer">
            Consultar disponibilidad
          </a>
        </div>
      </div>
    </footer>
  );
}

function EditorialLanding({ site }: { site: DemoSite }) {
  return (
    <>
      <section id="inicio" className="mx-auto grid min-h-[calc(88svh-64px)] max-w-7xl items-end gap-8 px-4 pb-10 pt-8 sm:px-6 lg:grid-cols-[0.78fr_1.22fr]">
        <div className="pb-4">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--demo-primary)]">{site.eyebrow}</p>
          <h1 className="mt-5 font-[family-name:var(--demo-heading)] text-5xl font-normal leading-[0.98] sm:text-7xl lg:text-8xl">
            {site.heroTitle}
          </h1>
        </div>
        <div className="relative min-h-[430px] overflow-hidden rounded-t-full border border-[var(--demo-border)] bg-[var(--demo-surface)] shadow-xl shadow-black/10 sm:min-h-[560px]">
          <Image src={site.image} alt={site.imageAlt} fill priority sizes="(min-width: 1024px) 660px, 100vw" className="object-cover" />
        </div>
      </section>

      <section id="momento" className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[0.72fr_1fr]">
        <p className="font-[family-name:var(--demo-heading)] text-4xl leading-tight text-[var(--demo-secondary)] sm:text-5xl">
          {site.benefitsTitle}
        </p>
        <div className="space-y-5 text-lg leading-8 text-[var(--demo-muted)]">
          <p>{site.intro}</p>
          <p>{site.proof}</p>
        </div>
      </section>

      <section id="carta" className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="border-y border-[var(--demo-border)] py-8">
          <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--demo-primary)]">{site.category}</p>
              <h2 className="mt-3 font-[family-name:var(--demo-heading)] text-4xl font-normal leading-tight">{site.servicesTitle}</h2>
            </div>
            <a href="#visita" className="text-sm font-bold uppercase tracking-[0.16em] text-[var(--demo-primary)]">
              {site.secondaryCta}
            </a>
          </div>
          <div className="divide-y divide-[var(--demo-border)]">
            {site.services.map((service) => (
              <article key={service.title} className="grid gap-2 py-5 sm:grid-cols-[0.85fr_1fr_auto] sm:items-baseline">
                <h3 className="font-[family-name:var(--demo-heading)] text-2xl">{service.title}</h3>
                <p className="text-sm leading-6 text-[var(--demo-muted)]">{service.description}</p>
                <p className="font-bold text-[var(--demo-primary)]">{service.price}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="ritual" className="bg-[var(--demo-surface)] px-4 py-14 sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[var(--demo-primary)]">{site.tonoDeMarca}</p>
            <h2 className="mt-4 font-[family-name:var(--demo-heading)] text-4xl font-normal leading-tight sm:text-5xl">{site.processTitle}</h2>
            <p className="mt-6 max-w-2xl text-xl leading-9 text-[var(--demo-muted)]">{site.quote}</p>
            <p className="mt-4 text-sm font-bold uppercase tracking-[0.18em] text-[var(--demo-primary)]">{site.quoteBy}</p>
          </div>
          <div className="space-y-3">
            {site.process.map((step, index) => (
              <div key={step} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-[var(--demo-border)] pt-5">
                <span className="font-[family-name:var(--demo-heading)] text-3xl text-[var(--demo-primary)]">0{index + 1}</span>
                <p className="leading-7 text-[var(--demo-muted)]">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="visita" className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--demo-primary)]">Visita</p>
            <h2 className="mt-3 font-[family-name:var(--demo-heading)] text-4xl font-normal leading-tight">{site.contactTitle}</h2>
            <p className="mt-4 max-w-2xl leading-7 text-[var(--demo-muted)]">{site.contactIntro}</p>
          </div>
          <div className="space-y-3 border-l border-[var(--demo-border)] pl-5">
            <p className="text-lg font-bold">{site.address}</p>
            <p className="text-[var(--demo-muted)]">{site.hours}</p>
            <a href={site.whatsapp} className={buttonClass(site)} target="_blank" rel="noopener noreferrer">
              {site.primaryCta}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function DirectServiceLanding({ site }: { site: DemoSite }) {
  return (
    <>
      <section id="inicio" className="relative isolate overflow-hidden bg-black text-white">
        <Image src={site.image} alt={site.imageAlt} fill priority sizes="100vw" className="object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/86 to-black/24" />
        <div className="relative mx-auto grid min-h-[calc(88svh-64px)] max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_0.52fr] lg:items-end lg:py-14">
          <div>
            <p className="mb-4 text-xs font-black uppercase tracking-[0.3em] text-[var(--demo-primary)]">{site.eyebrow}</p>
            <h1 className="max-w-4xl font-[family-name:var(--demo-heading)] text-4xl uppercase leading-[0.98] sm:text-7xl lg:text-8xl">
              {site.heroTitle}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/76">{site.intro}</p>
          </div>
          <div className="border border-white/12 bg-black/64 p-5 backdrop-blur">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[var(--demo-primary)]">Reserva rapida</p>
            <p className="mt-4 text-2xl font-black">{site.proof}</p>
            <a href={site.whatsapp} className={`${buttonClass(site)} mt-6 w-full`} target="_blank" rel="noopener noreferrer">
              {site.primaryCta}
            </a>
          </div>
        </div>
      </section>

      <section id="servicios" className="bg-[var(--demo-bg)] px-4 py-10 text-white sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.24em] text-[var(--demo-primary)]">Servicios</p>
              <h2 className="mt-3 font-[family-name:var(--demo-heading)] text-4xl font-black uppercase">{site.servicesTitle}</h2>
            </div>
            <a href="#contacto" className="text-sm font-black uppercase tracking-[0.16em] text-[var(--demo-primary)]">
              Reservar ahora
            </a>
          </div>
          <div className="mt-7 divide-y divide-white/10 border-y border-white/10">
            {site.services.map((service) => (
              <article key={service.title} className="grid gap-3 py-5 md:grid-cols-[0.66fr_1fr_0.34fr] md:items-center">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--demo-primary)]">{service.meta}</p>
                  <h3 className="mt-2 text-2xl font-black">{service.title}</h3>
                </div>
                <p className="leading-7 text-white/68">{service.description}</p>
                <p className="text-xl font-black text-[var(--demo-primary)] md:text-right">{service.price}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="cortes" className="grid bg-black text-white md:grid-cols-[1fr_0.75fr_1.25fr]">
        {site.gallery.map((item, index) => (
          <div key={item} className="min-h-52 border-t border-white/10 p-6 md:border-l md:border-t-0">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[var(--demo-primary)]">{item}</p>
            <p className="mt-14 font-[family-name:var(--demo-heading)] text-6xl font-black">0{index + 1}</p>
          </div>
        ))}
      </section>

      <section id="experiencia" className="bg-[var(--demo-surface)] px-4 py-12 text-white sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.72fr_1fr]">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.24em] text-[var(--demo-primary)]">{site.tonoDeMarca}</p>
            <h2 className="mt-3 font-[family-name:var(--demo-heading)] text-4xl font-black uppercase">{site.processTitle}</h2>
            <p className="mt-5 text-lg leading-8 text-white/70">{site.quote}</p>
          </div>
          <div className="divide-y divide-white/10 border-y border-white/10">
            {site.process.map((step, index) => (
              <div key={step} className="grid gap-4 py-4 sm:grid-cols-[3rem_1fr]">
                <p className="text-3xl font-black text-[var(--demo-primary)]">0{index + 1}</p>
                <p className="leading-7 text-white/70">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contacto" className="bg-black px-4 py-10 text-white sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-6 border border-white/10 p-5 md:grid-cols-[1fr_0.85fr] md:p-8">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.24em] text-[var(--demo-primary)]">Reserva</p>
            <h2 className="mt-3 font-[family-name:var(--demo-heading)] text-4xl font-black uppercase">{site.contactTitle}</h2>
            <p className="mt-4 max-w-2xl leading-7 text-white/68">{site.contactIntro}</p>
            <a href={site.whatsapp} className={`${buttonClass(site)} mt-6`} target="_blank" rel="noopener noreferrer">
              {site.primaryCta}
            </a>
          </div>
          <div className="grid gap-3 text-sm sm:grid-cols-2">
            {[{ label: "Direccion", value: site.address }, { label: "Horario", value: site.hours }, ...site.details.slice(0, 2)].map((detail) => (
              <div key={detail.label} className="border border-white/10 bg-white/[0.04] p-4">
                <p className="text-xs font-black uppercase tracking-[0.16em] text-[var(--demo-primary)]">{detail.label}</p>
                <p className="mt-3 font-bold leading-6 text-white/82">{detail.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function PremiumProfessionalLanding({ site }: { site: DemoSite }) {
  return (
    <>
      <section id="inicio" className="px-4 pb-12 pt-12 sm:px-6 lg:pb-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[var(--demo-primary)]">{site.eyebrow}</p>
            <h1 className="mt-5 font-[family-name:var(--demo-heading)] text-4xl font-medium leading-tight sm:text-6xl lg:text-7xl">
              {site.heroTitle}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--demo-muted)]">{site.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={site.whatsapp} className={buttonClass(site)} target="_blank" rel="noopener noreferrer">
                {site.primaryCta}
              </a>
              <a href="#diagnostico" className={buttonClass(site, "secondary")}>
                {site.secondaryCta}
              </a>
            </div>
          </div>
          <div className="rounded-[2rem] border border-[var(--demo-border)] bg-white p-3 shadow-sm">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.6rem]">
              <Image src={site.image} alt={site.imageAlt} fill priority sizes="(min-width: 1024px) 610px, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section id="diagnostico" className="bg-[var(--demo-surface)] px-4 py-16 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.72fr_1fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[var(--demo-primary)]">Diagnostico</p>
            <h2 className="mt-4 font-[family-name:var(--demo-heading)] text-4xl font-medium leading-tight">{site.benefitsTitle}</h2>
          </div>
          <div className="space-y-5 text-lg leading-8 text-[var(--demo-muted)]">
            <p>{site.proof}</p>
            <p>{site.quote}</p>
          </div>
        </div>
      </section>

      <section id="tratamientos" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[0.58fr_1.42fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--demo-primary)]">{site.category}</p>
            <h2 className="mt-3 font-[family-name:var(--demo-heading)] text-4xl font-medium leading-tight">{site.servicesTitle}</h2>
          </div>
          <div className="space-y-4">
            {site.services.map((service) => (
              <article key={service.title} className="grid gap-4 rounded-2xl border border-[var(--demo-border)] bg-white p-5 md:grid-cols-[0.72fr_1fr_auto] md:items-center">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--demo-primary)]">{service.meta}</p>
                  <h3 className="mt-3 text-2xl font-bold">{service.title}</h3>
                </div>
                <p className="text-sm leading-6 text-[var(--demo-muted)]">{service.description}</p>
                <p className="font-bold text-[var(--demo-secondary)]">{service.price}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="experiencia" className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[var(--demo-primary)]">{site.tonoDeMarca}</p>
          <h2 className="mt-4 font-[family-name:var(--demo-heading)] text-4xl font-medium leading-tight">{site.processTitle}</h2>
        </div>
        <div className="space-y-3">
          {site.process.map((step, index) => (
            <div key={step} className="rounded-2xl border border-[var(--demo-border)] bg-white p-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--demo-primary)]">Paso 0{index + 1}</p>
              <p className="mt-3 leading-7 text-[var(--demo-muted)]">{step}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="resenas" className="bg-[var(--demo-secondary)] px-4 py-16 text-white sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--demo-accent)]">Confianza</p>
            <h2 className="mt-3 font-[family-name:var(--demo-heading)] text-4xl font-medium leading-tight">Confianza antes del tratamiento.</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {site.testimonials.map((item) => (
              <blockquote key={item.quote} className="rounded-2xl border border-white/12 bg-white/[0.06] p-6">
                <p className="text-lg leading-8 text-white/82">{item.quote}</p>
                <cite className="mt-4 block text-sm font-bold uppercase tracking-[0.16em] text-[var(--demo-accent)]">{item.by}</cite>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section id="contacto" className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--demo-primary)]">Turno/evaluacion</p>
          <h2 className="mt-3 font-[family-name:var(--demo-heading)] text-4xl font-medium leading-tight">{site.contactTitle}</h2>
          <p className="mt-5 leading-7 text-[var(--demo-muted)]">{site.contactIntro}</p>
          <a href={site.whatsapp} className={`${buttonClass(site)} mt-7`} target="_blank" rel="noopener noreferrer">
            {site.primaryCta}
          </a>
        </div>
        <DetailGrid site={site} />
      </section>
    </>
  );
}

function CatalogProductsLanding({ site }: { site: DemoSite }) {
  return (
    <>
      <section id="inicio" className="bg-[var(--demo-surface)]">
        <div className="mx-auto grid min-h-[calc(88svh-64px)] max-w-7xl gap-5 px-4 py-8 sm:px-6 lg:grid-cols-[0.88fr_1.12fr] lg:items-stretch">
          <div className="flex flex-col justify-center">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[var(--demo-primary)]">{site.eyebrow}</p>
            <h1 className="mt-5 font-[family-name:var(--demo-heading)] text-5xl font-normal leading-[1.02] sm:text-7xl lg:text-8xl">
              {site.heroTitle}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--demo-muted)]">{site.intro}</p>
          </div>
          <div className="grid min-h-[520px] gap-4 sm:grid-cols-[1fr_0.62fr]">
            <div className="relative overflow-hidden bg-[var(--demo-bg)] shadow-xl shadow-black/10">
              <Image src={site.image} alt={site.imageAlt} fill priority sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
            </div>
            <div className="grid gap-4">
              {site.plans.slice(0, 2).map((plan) => (
                <div key={plan.title} className="flex flex-col justify-between border border-[var(--demo-border)] bg-[var(--demo-bg)] p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--demo-primary)]">{plan.meta}</p>
                  <h2 className="font-[family-name:var(--demo-heading)] text-3xl leading-tight">{plan.title}</h2>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="categorias" className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="max-w-xl font-[family-name:var(--demo-heading)] text-4xl font-normal leading-tight sm:text-6xl">{site.servicesTitle}</h2>
          <p className="max-w-sm text-sm leading-6 text-[var(--demo-muted)]">{site.galleryIntro}</p>
        </div>
        <div className="grid auto-rows-[minmax(250px,auto)] gap-4 md:grid-cols-[1.15fr_0.85fr_1fr]">
          {site.services.map((service, index) => (
            <article
              key={service.title}
              className={`flex flex-col justify-between border border-[var(--demo-border)] bg-[var(--demo-surface)] p-6 ${
                index === 0 ? "md:row-span-2" : ""
              }`}
            >
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--demo-primary)]">{service.meta}</p>
              <div>
                <h3 className="font-[family-name:var(--demo-heading)] text-4xl">{service.title}</h3>
                <p className="mt-4 leading-7 text-[var(--demo-muted)]">{service.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="destacados" className="bg-[var(--demo-secondary)] px-4 py-16 text-white sm:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[var(--demo-accent)]">Productos destacados</p>
          <div className="mt-5 grid gap-6 lg:grid-cols-[0.62fr_1.38fr]">
            <h2 className="font-[family-name:var(--demo-heading)] text-4xl font-normal leading-tight sm:text-6xl">Piezas para empezar un rincon.</h2>
            <div className="grid gap-4 md:grid-cols-3">
              {site.plans.map((plan, index) => (
                <article key={plan.title} className={`bg-white/[0.07] p-5 ${index === 1 ? "md:mt-10" : ""}`}>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--demo-accent)]">{plan.meta}</p>
                  <h3 className="mt-12 font-[family-name:var(--demo-heading)] text-3xl text-white">{plan.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/70">{plan.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="inspiracion" className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[0.78fr_1.22fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[var(--demo-primary)]">{site.benefitsTitle}</p>
          <h2 className="mt-4 font-[family-name:var(--demo-heading)] text-4xl font-normal leading-tight sm:text-6xl">{site.galleryTitle}</h2>
          <p className="mt-6 leading-8 text-[var(--demo-muted)]">{site.quote}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {site.benefits.map((benefit, index) => (
            <article
              key={benefit.title}
              className={`border border-[var(--demo-border)] bg-[var(--demo-surface)] p-6 ${
                index === 0 ? "sm:col-span-2" : ""
              }`}
            >
              <h3 className="font-[family-name:var(--demo-heading)] text-3xl">{benefit.title}</h3>
              <p className="mt-3 leading-7 text-[var(--demo-muted)]">{benefit.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="comprar" className="bg-[var(--demo-surface)] px-4 py-14 sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.72fr_1fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[var(--demo-primary)]">{site.processTitle}</p>
            <h2 className="mt-4 font-[family-name:var(--demo-heading)] text-4xl font-normal leading-tight sm:text-5xl">Elegis, consultas y coordinamos sin carrito obligatorio.</h2>
          </div>
          <div className="space-y-4">
            {site.process.map((step, index) => (
              <div key={step} className="grid grid-cols-[2.5rem_1fr] gap-4 border-t border-[var(--demo-border)] pt-4">
                <span className="font-[family-name:var(--demo-heading)] text-3xl text-[var(--demo-primary)]">{index + 1}</span>
                <p className="leading-7 text-[var(--demo-muted)]">{step}</p>
              </div>
            ))}
            <div className="flex flex-col gap-3 pt-4 sm:flex-row">
              <a href={site.whatsapp} className={buttonClass(site)} target="_blank" rel="noopener noreferrer">
                {site.primaryCta}
              </a>
              <a href={site.instagram} className={buttonClass(site, "secondary")} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="envios" className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-4 md:grid-cols-3">
          {site.schedule.map((item) => (
            <article key={item.day} className="border-t border-[var(--demo-border)] pt-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--demo-primary)]">{item.day}</p>
              <h3 className="mt-3 text-2xl font-bold">{item.time}</h3>
              <p className="mt-3 text-sm leading-6 text-[var(--demo-muted)]">{item.focus}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="contacto" className="px-4 pb-16 sm:px-6">
        <div className="mx-auto max-w-7xl border border-[var(--demo-border)] bg-[var(--demo-bg)] p-6 md:p-10">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--demo-primary)]">Tienda y consulta</p>
              <h2 className="mt-4 font-[family-name:var(--demo-heading)] text-4xl font-normal leading-tight">{site.contactTitle}</h2>
              <p className="mt-5 max-w-2xl leading-7 text-[var(--demo-muted)]">{site.contactIntro}</p>
            </div>
            <a href={site.whatsapp} className={buttonClass(site)} target="_blank" rel="noopener noreferrer">
              {site.primaryCta}
            </a>
          </div>
          <DetailGrid site={site} compact />
        </div>
      </section>
    </>
  );
}

function DemoBody({ site }: { site: DemoSite }) {
  switch (site.architecture) {
    case "editorial":
      return <EditorialLanding site={site} />;
    case "direct-service":
      return <DirectServiceLanding site={site} />;
    case "premium-professional":
      return <PremiumProfessionalLanding site={site} />;
    case "catalog-products":
      return <CatalogProductsLanding site={site} />;
    case "simple-local":
      return <EditorialLanding site={site} />;
  }
}

export function DemoLanding({ site }: { site: DemoSite }) {
  if (site.slug === "norte-barber-studio") {
    return <NorteBarberLanding site={site} />;
  }

  if (site.slug === "bruma-cafe") {
    return <BrumaCafeLanding site={site} />;
  }

  if (site.slug === "casa-oliva") {
    return <CasaOlivaLanding site={site} />;
  }

  if (site.slug === "luma-skin") {
    return <LumaSkinLanding site={site} />;
  }

  const rootHref = getDemoPath(site);

  return (
    <main style={getVariables(site)} className="min-h-screen overflow-x-hidden bg-[var(--demo-bg)] font-[family-name:var(--demo-body)] text-[var(--demo-text)]">
      <Header site={site} rootHref={rootHref} />
      <DemoBody site={site} />
      <Footer site={site} />
    </main>
  );
}
