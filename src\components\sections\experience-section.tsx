import { AnimatedSection } from "@/components/animated-section";
import { experienceItems } from "@/lib/site";

export function ExperienceSection() {
  return (
    <AnimatedSection id="experiencia" className="py-20 sm:py-24">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">Experiência e autoridade</p>
            <h2 className="mt-4 font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
              Uma trajetória de builder, não de currículo comum.
            </h2>
            <p className="mt-5 max-w-xl leading-8 text-white/58">
              O foco é conectar crescimento, dados, IA e execução para desenhar
              sistemas que resolvem fricções comerciais e operacionais.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-5 top-4 hidden h-[calc(100%-2rem)] w-px bg-gradient-to-b from-sky-300/55 via-white/10 to-transparent sm:block" />
            <div className="space-y-4">
              {experienceItems.map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    className="panel-radius relative border border-white/10 bg-white/[0.04] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors hover:border-sky-300/30 hover:bg-white/[0.065] sm:pl-16"
                    key={item.title}
                  >
                    <span className="mb-5 grid size-11 place-items-center rounded-[8px] border border-sky-300/24 bg-sky-400/10 text-sky-200 sm:absolute sm:left-0 sm:top-5">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="font-display text-xl font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3 leading-8 text-white/58">
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
