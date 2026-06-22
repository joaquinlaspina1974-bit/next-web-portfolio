"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import type { DemoSite } from "@/data/demoSites";

const diagnosisOptions = [
  {
    key: "limpieza",
    label: "Limpieza profunda",
    shortLabel: "Limpieza",
    description: "Para piel con impurezas, poros visibles o sensacion pesada.",
    recommendation:
      "Recomendacion orientativa: higiene facial profunda con evaluacion previa para definir sensibilidad, extracciones y cierre hidratante.",
  },
  {
    key: "hidratacion",
    label: "Hidratacion",
    shortLabel: "Hidratacion",
    description: "Para piel tirante, opaca o con falta de confort.",
    recommendation:
      "Recomendacion orientativa: tratamiento hidratante con evaluacion previa para pieles sensibles o deshidratadas.",
  },
  {
    key: "manchas",
    label: "Manchas",
    shortLabel: "Manchas",
    description: "Para tono irregular, marcas recientes o falta de uniformidad.",
    recommendation:
      "Recomendacion orientativa: protocolo de luminosidad y tono parejo, siempre con seguimiento y cuidado responsable.",
  },
  {
    key: "acne",
    label: "Acne",
    shortLabel: "Acne",
    description: "Para brotes, textura activa o piel que necesita calma.",
    recommendation:
      "Recomendacion orientativa: evaluacion inicial para acompanar brotes con limpieza cuidadosa, rutina simple y seguimiento.",
  },
  {
    key: "textura",
    label: "Textura",
    shortLabel: "Textura",
    description: "Para asperezas, poros marcados o superficie despareja.",
    recommendation:
      "Recomendacion orientativa: tratamiento progresivo para textura, definido segun tolerancia y estado real de la piel.",
  },
  {
    key: "luminosidad",
    label: "Luminosidad",
    shortLabel: "Luminosidad",
    description: "Para piel apagada, cansancio visible o falta de brillo natural.",
    recommendation:
      "Recomendacion orientativa: facial de luminosidad con activos suaves y recomendacion posterior para sostener el cuidado.",
  },
];

const processSteps = [
  {
    title: "Evaluacion inicial",
    text: "Escuchamos tu objetivo, rutina, sensibilidad y tratamientos previos antes de sugerir un camino.",
  },
  {
    title: "Recomendacion personalizada",
    text: "Definimos una propuesta posible, explicada con claridad y sin promesas irreales.",
  },
  {
    title: "Tratamiento",
    text: "Trabajamos con tiempos tranquilos, cabina preparada y productos elegidos para cada caso.",
  },
  {
    title: "Seguimiento",
    text: "Compartimos indicaciones simples y ajustamos la recomendacion segun evolucion.",
  },
];

const trustSignals = [
  "Evaluacion previa",
  "Atencion personalizada",
  "Tratamientos no invasivos",
  "Seguimiento responsable",
  "Productos seleccionados",
  "Cuidado sin promesas exageradas",
];

const faqs = [
  {
    question: "Necesito evaluacion previa?",
    answer:
      "Si. La evaluacion ayuda a entender tipo de piel, sensibilidad, habitos y objetivo antes de recomendar un tratamiento.",
  },
  {
    question: "Como se que tratamiento me conviene?",
    answer:
      "Podemos orientarte por necesidad de piel y terminar de definirlo en la consulta, con una recomendacion responsable.",
  },
  {
    question: "Cada cuanto se recomienda volver?",
    answer:
      "Depende de tu piel, rutina y objetivo. En general se propone un seguimiento posible, sin forzar frecuencia innecesaria.",
  },
  {
    question: "Los tratamientos son invasivos?",
    answer:
      "La propuesta de Luma prioriza protocolos faciales no invasivos y cuidado progresivo. Cada caso se evalua antes.",
  },
  {
    question: "Puedo consultar por WhatsApp?",
    answer:
      "Si. Podes escribir con tu necesidad principal y una preferencia de horario para coordinar la evaluacion.",
  },
];

function LumaButton({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: string;
  variant?: "primary" | "secondary" | "ghost";
}) {
  const base =
    "inline-flex min-h-12 items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4";

  const styles = {
    primary: "bg-[#6e6258] text-white shadow-[0_14px_36px_rgba(92,76,66,0.18)] hover:bg-[#524941] focus-visible:outline-[#6e6258]",
    secondary: "border border-[#d9ccc2] bg-white/80 text-[#423a34] hover:border-[#b9aaa0] hover:bg-white focus-visible:outline-[#b9aaa0]",
    ghost: "text-[#5f554d] underline decoration-[#cdbdb3] underline-offset-4 hover:text-[#2f2b27] focus-visible:outline-[#b9aaa0]",
  };

  return (
    <a
      href={href}
      className={`${base} ${styles[variant]}`}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  );
}

function LumaImage({ site }: { site: DemoSite }) {
  return (
    <Image
      src={site.image}
      alt="Cabina luminosa de estetica facial con camilla preparada y productos de cuidado"
      fill
      priority
      sizes="(min-width: 1024px) 44vw, 100vw"
      className="object-cover"
    />
  );
}

export function LumaSkinLanding({ site }: { site: DemoSite }) {
  const [selectedNeed, setSelectedNeed] = useState(diagnosisOptions[1]);
  const [openFaq, setOpenFaq] = useState(0);
  const [formSent, setFormSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormSent(true);
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#fbf7f2] pb-20 text-[#2f2a25] md:pb-0">
      <header className="sticky top-0 z-50 border-b border-[#eadfd6] bg-[#fbf7f2]/88 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link href={`/${site.slug}`} className="text-lg font-semibold tracking-[-0.02em] text-[#2f2a25]">
            Luma Skin
          </Link>
          <nav className="hidden items-center gap-7 text-sm font-medium text-[#70665d] lg:flex" aria-label="Navegacion Luma Skin">
            <a href="#diagnostico" className="hover:text-[#2f2a25]">Diagnostico</a>
            <a href="#tratamientos" className="hover:text-[#2f2a25]">Tratamientos</a>
            <a href="#proceso" className="hover:text-[#2f2a25]">Proceso</a>
            <a href="#evaluacion" className="hover:text-[#2f2a25]">Evaluacion</a>
          </nav>
          <LumaButton href="#evaluacion">Solicitar evaluacion</LumaButton>
        </div>
      </header>

      <section id="inicio" className="px-4 pb-14 pt-12 sm:px-6 lg:pb-20 lg:pt-16">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#a48f83]">Estetica facial premium en Belgrano</p>
            <h1 className="mt-5 max-w-3xl text-5xl font-light leading-[1.02] tracking-[-0.045em] text-[#2f2a25] sm:text-7xl">
              Cuidado facial con diagnostico, calma y seguimiento.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#70665d]">
              Evaluamos tu necesidad antes de sugerir un tratamiento. Una experiencia pensada para acompanar tu piel con criterio, no para prometer cambios irreales.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <LumaButton href="#evaluacion">Solicitar evaluacion</LumaButton>
              <LumaButton href="#diagnostico" variant="secondary">Ver diagnostico</LumaButton>
            </div>
          </div>
          <div className="relative min-h-[500px] overflow-hidden rounded-[2rem] border border-[#eee3db] bg-white p-3 shadow-[0_28px_90px_rgba(80,63,53,0.12)]">
            <div className="relative h-full min-h-[476px] overflow-hidden rounded-[1.55rem] bg-[#efe7df]">
              <LumaImage site={site} />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2f2a25]/64 via-[#2f2a25]/18 to-transparent p-6 text-white">
                <p className="max-w-sm text-sm font-medium leading-6 text-white/90">
                  Primera orientacion, cabina preparada y recomendacion ajustada a cada piel.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="diagnostico" className="px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-6xl rounded-[2rem] border border-[#eadfd6] bg-white p-5 shadow-[0_20px_70px_rgba(80,63,53,0.07)] sm:p-8">
          <div className="grid gap-8 lg:grid-cols-[0.72fr_1fr] lg:items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#a48f83]">Diagnostico interactivo</p>
              <h2 className="mt-4 text-4xl font-light leading-tight tracking-[-0.035em] sm:text-5xl">
                Elegi la necesidad que queres consultar.
              </h2>
              <p className="mt-5 text-base leading-8 text-[#70665d]">
                Este selector no reemplaza una evaluacion, pero ayuda a ordenar la primera consulta con una recomendacion orientativa.
              </p>
            </div>
            <div className="grid gap-4">
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3" role="listbox" aria-label="Necesidades de piel">
                {diagnosisOptions.map((option) => {
                  const active = selectedNeed.key === option.key;

                  return (
                    <button
                      key={option.key}
                      type="button"
                      onClick={() => setSelectedNeed(option)}
                      className={`min-h-28 rounded-[1.25rem] border p-4 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                        active
                          ? "border-[#6e6258] bg-[#6e6258] text-white shadow-[0_18px_42px_rgba(92,76,66,0.18)] focus-visible:outline-[#6e6258]"
                          : "border-[#eadfd6] bg-[#fbf7f2] text-[#423a34] hover:border-[#cdbdb3] hover:bg-white focus-visible:outline-[#b9aaa0]"
                      }`}
                      aria-selected={active}
                      role="option"
                    >
                      <span className="block text-base font-semibold">{option.label}</span>
                      <span className={`mt-2 block text-sm leading-5 ${active ? "text-white/78" : "text-[#70665d]"}`}>
                        {option.description}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="rounded-[1.5rem] bg-[#f2ebe5] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9d8178]">Seleccion actual</p>
                <h3 className="mt-3 text-2xl font-light tracking-[-0.02em]">{selectedNeed.label}</h3>
                <p className="mt-3 text-base leading-7 text-[#5f554d]">{selectedNeed.recommendation}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="tratamientos" className="px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-9 grid gap-5 lg:grid-cols-[0.7fr_1fr] lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#a48f83]">Tratamientos por objetivo</p>
              <h2 className="mt-4 text-4xl font-light leading-tight tracking-[-0.035em] sm:text-5xl">
                No elegimos por tendencia. Elegimos por necesidad.
              </h2>
            </div>
            <p className="max-w-xl text-base leading-8 text-[#70665d]">
              Cada objetivo se conversa antes de reservar para cuidar expectativas, sensibilidad y frecuencia posible.
            </p>
          </div>
          <div className="divide-y divide-[#eadfd6] rounded-[2rem] border border-[#eadfd6] bg-white">
            {diagnosisOptions.map((option, index) => (
              <article key={option.key} className="grid gap-4 p-5 sm:p-6 lg:grid-cols-[0.34fr_1fr_0.24fr] lg:items-center">
                <p className="text-sm font-semibold text-[#b58e84]">0{index + 1}</p>
                <div>
                  <h3 className="text-2xl font-light tracking-[-0.02em]">{option.shortLabel}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-[#70665d]">{option.description}</p>
                </div>
                <a href="#evaluacion" className="text-sm font-semibold text-[#6e6258] underline decoration-[#d7c8be] underline-offset-4 hover:text-[#2f2a25]">
                  Consultar objetivo
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="proceso" className="bg-[#f2ebe5] px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9d8178]">Proceso premium</p>
            <h2 className="mt-4 text-4xl font-light leading-tight tracking-[-0.035em] sm:text-5xl">
              Un sistema de atencion claro, cuidado y sin apuro.
            </h2>
          </div>
          <div className="relative grid gap-4 lg:grid-cols-4">
            <div className="absolute left-0 top-9 hidden h-px w-full bg-[#d9c8bd] lg:block" aria-hidden="true" />
            {processSteps.map((step, index) => (
              <article key={step.title} className="relative rounded-[1.5rem] border border-[#e1d2c8] bg-[#fbf7f2] p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#6e6258] text-sm font-semibold text-white">
                  0{index + 1}
                </span>
                <h3 className="mt-8 text-2xl font-light tracking-[-0.02em]">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#70665d]">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="confianza" className="px-4 py-16 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.62fr_1fr] lg:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#a48f83]">Confianza y experiencia</p>
            <h2 className="mt-4 text-4xl font-light leading-tight tracking-[-0.035em] sm:text-5xl">
              Senales concretas para una consulta mas tranquila.
            </h2>
            <p className="mt-5 text-base leading-8 text-[#70665d]">
              La experiencia prioriza escucha, cuidado responsable y explicaciones claras antes, durante y despues del tratamiento.
            </p>
          </div>
          <div className="grid gap-4">
            <div className="grid gap-3 sm:grid-cols-2">
              {trustSignals.map((signal) => (
                <p key={signal} className="rounded-[1.25rem] border border-[#eadfd6] bg-white px-5 py-4 text-sm font-semibold text-[#423a34]">
                  {signal}
                </p>
              ))}
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {site.testimonials.slice(0, 2).map((item) => (
                <blockquote key={item.quote} className="rounded-[1.5rem] bg-[#6e6258] p-6 text-white">
                  <p className="text-base leading-7 text-white/86">{item.quote}</p>
                  <cite className="mt-5 block text-xs font-semibold uppercase tracking-[0.18em] text-[#eadfd8]">{item.by}</cite>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="evaluacion" className="px-4 py-16 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] border border-[#eadfd6] bg-white p-5 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#a48f83]">FAQ premium</p>
            <h2 className="mt-4 text-4xl font-light leading-tight tracking-[-0.035em] sm:text-5xl">
              Preguntas antes de reservar.
            </h2>
            <div className="mt-7 divide-y divide-[#eadfd6]">
              {faqs.map((faq, index) => {
                const open = openFaq === index;

                return (
                  <div key={faq.question} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? -1 : index)}
                      className="flex w-full items-center justify-between gap-4 text-left text-base font-semibold text-[#2f2a25] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b9aaa0]"
                      aria-expanded={open}
                    >
                      <span>{faq.question}</span>
                      <span className="text-xl text-[#9d8178]" aria-hidden="true">{open ? "-" : "+"}</span>
                    </button>
                    {open ? <p className="mt-3 text-sm leading-6 text-[#70665d]">{faq.answer}</p> : null}
                  </div>
                );
              })}
            </div>
          </div>
          <form onSubmit={handleSubmit} className="rounded-[2rem] bg-[#2f2a25] p-5 text-white shadow-[0_24px_90px_rgba(47,42,37,0.16)] sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#eadfd8]">Formulario de evaluacion</p>
            <h2 className="mt-4 text-4xl font-light leading-tight tracking-[-0.035em]">
              Contanos que necesita tu piel.
            </h2>
            <div className="mt-7 grid gap-4">
              <label className="grid gap-2 text-sm font-semibold text-white/86">
                Nombre
                <input
                  name="name"
                  type="text"
                  placeholder="Tu nombre"
                  className="min-h-12 rounded-2xl border border-white/12 bg-white/10 px-4 text-base font-normal text-white outline-none placeholder:text-white/45 focus:border-[#eadfd8]"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-white/86">
                Tipo de piel
                <select name="skinType" className="min-h-12 rounded-2xl border border-white/12 bg-[#3d362f] px-4 text-base font-normal text-white outline-none focus:border-[#eadfd8]">
                  <option>Normal</option>
                  <option>Sensible</option>
                  <option>Seca</option>
                  <option>Mixta</option>
                  <option>Grasa</option>
                  <option>No estoy segura</option>
                </select>
              </label>
              <label className="grid gap-2 text-sm font-semibold text-white/86">
                Necesidad principal
                <select name="mainNeed" defaultValue={selectedNeed.label} className="min-h-12 rounded-2xl border border-white/12 bg-[#3d362f] px-4 text-base font-normal text-white outline-none focus:border-[#eadfd8]">
                  {diagnosisOptions.map((option) => (
                    <option key={option.key}>{option.label}</option>
                  ))}
                </select>
              </label>
              <fieldset className="grid gap-3">
                <legend className="text-sm font-semibold text-white/86">Preferencia de contacto</legend>
                <div className="grid gap-2 sm:grid-cols-2">
                  {["WhatsApp", "Instagram"].map((item) => (
                    <label key={item} className="flex min-h-12 items-center gap-3 rounded-2xl border border-white/12 bg-white/10 px-4 text-sm text-white/86">
                      <input type="radio" name="contact" defaultChecked={item === "WhatsApp"} className="accent-[#eadfd8]" />
                      {item}
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
            <button
              type="submit"
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#eadfd8] px-5 py-3 text-sm font-semibold text-[#2f2a25] transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#eadfd8]"
            >
              Solicitar evaluacion
            </button>
            {formSent ? (
              <p className="mt-4 rounded-2xl bg-white/10 p-4 text-sm leading-6 text-white/86" role="status">
                Solicitud preparada. Podes continuar por WhatsApp para coordinar la evaluacion.
              </p>
            ) : null}
          </form>
        </div>
      </section>

      <section id="contacto" className="px-4 pb-10 pt-6 sm:px-6">
        <div className="mx-auto max-w-6xl rounded-[2rem] border border-[#eadfd6] bg-white p-6 shadow-[0_24px_80px_rgba(80,63,53,0.10)] sm:p-8">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.62fr] lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#a48f83]">Evaluacion y contacto</p>
              <h2 className="mt-4 max-w-3xl text-4xl font-light leading-tight tracking-[-0.035em] sm:text-6xl">
                Empeza con una consulta simple y bien orientada.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-[#70665d]">
                Escribinos tu necesidad principal, si ya hiciste tratamientos y que horarios te sirven. Te respondemos con una primera orientacion.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <LumaButton href={site.whatsapp}>Solicitar evaluacion por WhatsApp</LumaButton>
                <LumaButton href="#tratamientos" variant="secondary">Consultar tratamientos</LumaButton>
              </div>
            </div>
            <address className="not-italic rounded-[1.5rem] bg-[#f2ebe5] p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9d8178]">Ubicacion</p>
              <p className="mt-3 text-xl font-semibold">{site.address}</p>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#9d8178]">Horarios</p>
              <p className="mt-3 leading-7 text-[#70665d]">{site.hours}</p>
            </address>
          </div>
          <footer className="mt-10 border-t border-[#eadfd6] pt-5 text-sm text-[#70665d] sm:flex sm:items-center sm:justify-between">
            <p className="text-lg font-semibold text-[#2f2a25]">Luma Skin</p>
            <p className="mt-2 sm:mt-0">Cuidado facial con criterio, calma y seguimiento.</p>
          </footer>
        </div>
      </section>

      <div className="fixed inset-x-3 bottom-3 z-50 rounded-full border border-[#eadfd6] bg-white/94 p-2 shadow-[0_20px_60px_rgba(47,42,37,0.18)] backdrop-blur md:inset-x-auto md:bottom-6 md:right-6">
        <a
          href="#evaluacion"
          className="flex min-h-12 items-center justify-center rounded-full bg-[#6e6258] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#524941] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6e6258]"
        >
          Solicitar evaluacion
        </a>
      </div>
    </main>
  );
}
