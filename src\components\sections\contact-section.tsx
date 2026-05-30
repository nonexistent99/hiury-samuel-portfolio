import { ArrowUpRight, CalendarDays, MessageCircle, Sparkles } from "lucide-react";
import Link from "next/link";

import { AnimatedSection } from "@/components/animated-section";
import { Button } from "@/components/ui/button";

type ContactSectionProps = {
  calBookingUrl: string | null;
  calEmbedUrl: string | null;
  whatsappUrl: string | null;
};

function CalendarFallback() {
  const slots = ["Estratégia", "Automação", "SaaS", "Operação"];

  return (
    <div className="flex min-h-[460px] flex-col justify-between rounded-[8px] border border-white/10 bg-black/30 p-5">
      <div>
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-white">Agenda consultiva</p>
            <p className="mt-1 text-xs text-white/45">
              Conversas focadas em diagnóstico e direção.
            </p>
          </div>
          <CalendarDays className="size-5 text-sky-300" />
        </div>
        <div className="grid gap-3">
          {slots.map((slot, index) => (
            <div
              className="flex items-center justify-between rounded-[8px] border border-white/10 bg-white/[0.045] p-4"
              key={slot}
            >
              <div>
                <p className="text-sm font-medium text-white">{slot}</p>
                <p className="mt-1 text-xs text-white/42">
                  {index + 1} bloco de análise
                </p>
              </div>
              <span className="size-2 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(103,232,249,0.75)]" />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-6 rounded-[8px] border border-sky-300/18 bg-sky-300/10 p-4">
        <p className="text-sm leading-7 text-white/70">
          Tempo reservado para entender cenário, mapear gargalos e sair com uma
          direção de execução mais clara.
        </p>
      </div>
    </div>
  );
}

export function ContactSection({
  calBookingUrl,
  calEmbedUrl,
  whatsappUrl,
}: ContactSectionProps) {
  const bookingHref = calBookingUrl ?? "#contato";
  const talkHref = whatsappUrl ?? bookingHref;

  return (
    <AnimatedSection id="contato" className="py-20 sm:py-24">
      <div className="section-shell">
        <div className="glass-panel panel-radius relative overflow-hidden p-6 sm:p-8 lg:p-10">
          <div className="absolute inset-x-0 top-0 h-52 bg-gradient-to-b from-sky-300/16 to-transparent" />
          <div className="relative grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-[8px] border border-white/10 bg-white/[0.055] px-3 py-2 text-xs font-semibold text-white/72">
                <Sparkles className="size-4 text-cyan-300" />
                Próxima operação
              </div>
              <h2 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
                Vamos construir algo inteligente?
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-9 text-white/66">
                Se você quer unir estratégia, automação, inteligência
                artificial e execução para criar uma operação mais eficiente e
                escalável, vamos conversar.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg">
                  <Link href={bookingHref}>
                    Agendar conversa
                    <ArrowUpRight />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="secondary">
                  <Link href={talkHref}>
                    Falar comigo
                    <MessageCircle />
                  </Link>
                </Button>
              </div>

              <div className="mt-10 grid gap-3 sm:grid-cols-3">
                {["Diagnóstico", "Automação", "Execução"].map((item) => (
                  <div
                    className="rounded-[8px] border border-white/10 bg-white/[0.035] p-4"
                    key={item}
                  >
                    <p className="font-display text-sm font-semibold text-white">
                      {item}
                    </p>
                    <p className="mt-2 text-xs leading-6 text-white/46">
                      Uma conversa objetiva para mapear caminhos de escala.
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-[8px] border border-white/10 bg-black/30 shadow-panel">
              {calEmbedUrl ? (
                <iframe
                  src={calEmbedUrl}
                  title="Agendamento Cal.com"
                  className="h-[620px] w-full border-0 bg-white"
                  loading="lazy"
                />
              ) : (
                <CalendarFallback />
              )}
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
