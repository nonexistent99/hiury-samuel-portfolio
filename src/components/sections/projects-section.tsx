import { ArrowUpRight } from "lucide-react";
import { existsSync } from "node:fs";
import { join } from "node:path";

import { AnimatedSection } from "@/components/animated-section";
import { Chip } from "@/components/ui/chip";
import { ProductMockup } from "@/components/visuals/product-mockup";
import { SmartImage } from "@/components/visuals/smart-image";
import { projects } from "@/lib/site";
import { cn } from "@/lib/utils";

const accentClasses = {
  emerald: "from-emerald-300/24 via-emerald-300/8 to-transparent",
  orange: "from-orange-300/22 via-orange-300/8 to-transparent",
  violet: "from-violet-300/24 via-violet-300/8 to-transparent",
};

function publicAssetExists(src: string) {
  return existsSync(join(process.cwd(), "public", src.replace(/^\//, "")));
}

export function ProjectsSection() {
  return (
    <AnimatedSection id="projetos" className="py-20 sm:py-24">
      <div className="section-shell">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="eyebrow">Projetos proprietários</p>
            <h2 className="mt-4 font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
              Showcases visuais de produtos em construção e operação.
            </h2>
          </div>
          <p className="max-w-md leading-8 text-white/58">
            Os projetos aparecem como produtos autorais: interface, visão de
            negócio, posicionamento e execução aplicada a operações reais.
          </p>
        </div>

        <div className="space-y-6">
          {projects.map((project, index) => (
            <article
              className="glass-panel panel-radius group relative overflow-hidden p-4 sm:p-6"
              key={project.name}
            >
              <div
                className={cn(
                  "absolute inset-x-0 top-0 h-40 bg-gradient-to-b opacity-90",
                  accentClasses[project.accent],
                )}
              />
              <div
                className={cn(
                  "relative grid gap-7 lg:grid-cols-[0.86fr_1.14fr] lg:items-center",
                  index % 2 === 1 && "lg:grid-cols-[1.14fr_0.86fr]",
                )}
              >
                <div className={cn(index % 2 === 1 && "lg:order-2")}>
                  <div className="mb-4 flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-[8px] border border-white/10 bg-white/[0.06] font-display text-xs font-black text-white">
                      0{index + 1}
                    </span>
                    <p className="text-sm font-medium text-white/52">
                      {project.subtitle}
                    </p>
                  </div>
                  <h3 className="font-display text-3xl font-bold text-white sm:text-4xl">
                    {project.name}
                  </h3>
                  <p className="mt-5 max-w-xl leading-8 text-white/62">
                    {project.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Chip key={tag}>{tag}</Chip>
                    ))}
                  </div>
                  <div className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-sky-200">
                    Showcase de produto
                    <ArrowUpRight className="size-4" />
                  </div>
                </div>

                <div
                  className={cn(
                    "relative aspect-[4/3] min-h-0 overflow-hidden rounded-[8px] border border-white/10 bg-black/40 shadow-panel transition-transform duration-500 group-hover:scale-[1.01]",
                    index % 2 === 1 && "lg:order-1",
                  )}
                >
                  {publicAssetExists(project.image) ? (
                    <>
                      <SmartImage
                        src={project.image}
                        alt={`Showcase visual do projeto ${project.name}`}
                        className="object-contain"
                        fallback={
                          <ProductMockup
                            accent={project.accent}
                            title={project.name}
                          />
                        }
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    </>
                  ) : (
                    <ProductMockup
                      accent={project.accent}
                      title={project.name}
                    />
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
