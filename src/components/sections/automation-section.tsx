import { ArrowRight } from "lucide-react";

import { AnimatedSection } from "@/components/animated-section";
import { automationItems } from "@/lib/site";

export function AutomationSection() {
  return (
    <AnimatedSection id="automacoes" className="py-20 sm:py-24">
      <div className="section-shell">
        <div className="glass-panel panel-radius relative overflow-hidden p-6 sm:p-8 lg:p-10">
          <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-cyan-300/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-violet-300/10 blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:items-center">
            <div>
              <p className="eyebrow">Automações com IA</p>
              <h2 className="mt-4 font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
                Menos operação manual. Mais velocidade comercial.
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-9 text-white/66">
                Desenvolvo automações que conectam IA, WhatsApp, atendimento,
                follow-up, comercial e operação para reduzir trabalho manual,
                acelerar respostas e melhorar conversão.
              </p>
            </div>

            <div className="grid gap-3">
              {automationItems.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    className="group grid gap-4 rounded-[8px] border border-white/10 bg-black/24 p-4 transition-all duration-300 hover:border-cyan-300/32 hover:bg-white/[0.055] sm:grid-cols-[auto_1fr_auto] sm:items-center"
                    key={item.title}
                  >
                    <span className="grid size-11 place-items-center rounded-[8px] border border-white/10 bg-white/[0.055] text-cyan-300 transition-colors group-hover:bg-cyan-300/10">
                      <Icon className="size-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-white/54">
                        {item.description}
                      </p>
                    </div>
                    <div className="hidden items-center gap-3 text-xs font-semibold text-white/30 sm:flex">
                      0{index + 1}
                      <ArrowRight className="size-4 transition-colors group-hover:text-cyan-200" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
