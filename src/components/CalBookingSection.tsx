"use client";

import { CalendarDays, ExternalLink } from "lucide-react";
import Link from "next/link";

import { AnimatedSection } from "@/components/animated-section";
import { Button } from "@/components/ui/button";

type CalBookingSectionProps = {
  calBookingUrl: string | null;
  calEmbedUrl: string | null;
};

function CalFallback({ calBookingUrl }: { calBookingUrl: string | null }) {
  return (
    <div className="grid min-h-[460px] place-items-center rounded-[22px] border border-white/10 bg-black/30 p-6 text-center sm:p-10">
      <div className="max-w-md">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl border border-sky-300/20 bg-sky-300/10 text-sky-200">
          <CalendarDays className="size-6" />
        </span>
        <h3 className="mt-6 font-display text-2xl font-semibold text-white">
          Agenda em preparação
        </h3>
        <p className="mt-4 leading-7 text-white/58">
          Assim que o link público do Cal.com for configurado, o calendário
          aparece aqui com a mesma experiência integrada ao site.
        </p>
        {calBookingUrl && (
          <Button asChild className="mt-7">
            <Link href={calBookingUrl} target="_blank" rel="noreferrer">
              Abrir agenda
              <ExternalLink />
            </Link>
          </Button>
        )}
      </div>
    </div>
  );
}

export function CalBookingSection({
  calBookingUrl,
  calEmbedUrl,
}: CalBookingSectionProps) {
  return (
    <AnimatedSection
      id="agendamento"
      className="relative scroll-mt-24 pb-24 pt-8 sm:pb-32"
    >
      <div className="section-shell">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 text-center">
            <p className="eyebrow">Agenda</p>
            <h2 className="mt-4 font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
              Agende uma conversa
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/64 sm:text-lg">
              Escolha um horário para conversarmos sobre IA, automação,
              marketing e sistemas digitais.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-950/70 p-3 shadow-2xl shadow-sky-950/45 sm:p-5 lg:p-6">
            <div className="pointer-events-none absolute -left-20 top-12 size-72 rounded-full bg-cyan-300/10 blur-3xl" />
            <div className="pointer-events-none absolute -right-20 bottom-0 size-80 rounded-full bg-emerald-300/10 blur-3xl" />
            <div className="relative overflow-hidden rounded-[22px] border border-white/10 bg-black/40">
              {calEmbedUrl ? (
                <iframe
                  src={calEmbedUrl}
                  title="Agendamento Cal.com"
                  className="h-[680px] w-full border-0 bg-slate-950 sm:h-[740px]"
                  loading="lazy"
                  allow="clipboard-write"
                />
              ) : (
                <CalFallback calBookingUrl={calBookingUrl} />
              )}
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
