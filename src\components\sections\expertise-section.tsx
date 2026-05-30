import { ArrowUpRight } from "lucide-react";

import { AnimatedSection } from "@/components/animated-section";
import { expertiseItems } from "@/lib/site";

export function ExpertiseSection() {
  return (
    <AnimatedSection id="especialidades" className="py-20 sm:py-24">
      <div className="section-shell">
        <div className="mb-10 max-w-3xl">
          <p className="eyebrow">Especialidades</p>
          <h2 className="mt-4 font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
            Áreas que transformam estratégia em operação.
          </h2>
          <p className="mt-5 max-w-2xl leading-8 text-white/58">
            Cada frente é pensada como parte do mesmo sistema: aquisição,
            inteligência, atendimento, dados e produto.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {expertiseItems.map((item) => {
            const Icon = item.icon;

            return (
              <article
                className="group panel-radius border border-white/10 bg-white/[0.04] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-sky-300/35 hover:bg-white/[0.07] hover:shadow-glow-soft"
                key={item.title}
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-[8px] border border-white/10 bg-black/30 text-sky-300 transition-colors group-hover:border-sky-300/35 group-hover:bg-sky-400/10">
                    <Icon className="size-5" />
                  </span>
                  <ArrowUpRight className="size-4 text-white/25 transition-colors group-hover:text-sky-200" />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-white/54">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
