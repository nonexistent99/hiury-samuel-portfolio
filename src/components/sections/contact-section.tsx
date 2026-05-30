import { ArrowUpRight, MessageCircle, Sparkles } from "lucide-react";
import Link from "next/link";

import { AnimatedSection } from "@/components/animated-section";
import { Button } from "@/components/ui/button";

type ContactSectionProps = {
  whatsappUrl: string | null;
};

export function ContactSection({
  whatsappUrl,
}: ContactSectionProps) {
  const bookingHref = "#agendamento";
  const talkHref = whatsappUrl ?? bookingHref;

  return (
    <AnimatedSection id="contato" className="py-20 sm:py-24">
      <div className="section-shell">
        <div className="glass-panel panel-radius relative overflow-hidden p-6 sm:p-8 lg:p-10">
          <div className="absolute inset-x-0 top-0 h-52 bg-gradient-to-b from-sky-300/16 to-transparent" />
          <div className="relative mx-auto max-w-5xl text-center">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-[8px] border border-white/10 bg-white/[0.055] px-3 py-2 text-xs font-semibold text-white/72">
                <Sparkles className="size-4 text-cyan-300" />
                Próxima operação
              </div>
              <h2 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
                Vamos construir algo inteligente?
              </h2>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-9 text-white/66">
                Se você quer unir estratégia, automação, inteligência
                artificial e execução para criar uma operação mais eficiente e
                escalável, vamos conversar.
              </p>

              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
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

              <div className="mt-10 grid gap-3 text-left sm:grid-cols-3">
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
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
