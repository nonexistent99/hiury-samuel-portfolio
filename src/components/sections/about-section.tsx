import { AnimatedSection } from "@/components/animated-section";

const capabilities = [
  "marketing",
  "automação",
  "análise de dados",
  "análise de mercado",
  "vendas",
  "IA aplicada",
  "construção de sistemas",
] as const;

export function AboutSection() {
  return (
    <AnimatedSection id="sobre" className="py-20 sm:py-24">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="eyebrow">Sobre</p>
            <h2 className="mt-4 max-w-xl font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
              Estratégia, produto e execução no mesmo movimento.
            </h2>
          </div>

          <div className="glass-panel panel-radius p-6 sm:p-8">
            <p className="text-xl leading-9 text-white/82">
              Com 19 anos e 5 anos de atuação no mercado, Hiury Samuel
              Brandão combina visão estratégica, marketing, desenvolvimento de
              sistemas e inteligência artificial para criar operações digitais
              mais inteligentes, escaláveis e orientadas a resultado.
            </p>
            <p className="mt-5 leading-8 text-white/58">
              A atuação conecta leitura de mercado, processos comerciais,
              automações, análise de dados e construção de produtos digitais
              para transformar oportunidade em operação.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-3 md:grid-cols-7">
          {capabilities.map((item) => (
            <div
              className="rounded-[8px] border border-white/10 bg-white/[0.035] px-4 py-4 text-center text-sm font-medium text-white/68 transition-colors hover:border-sky-300/30 hover:bg-white/[0.065] hover:text-white"
              key={item}
            >
              {item}
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-4">
          {[
            ["5 anos", "Atuação prática em mercado"],
            ["19 anos", "Builder jovem, execução intensa"],
            ["IA + Growth", "Estratégia conectada a automação"],
            ["SaaS", "Produtos digitais proprietários"],
          ].map(([value, label]) => (
            <div
              className="panel-radius border border-white/10 bg-black/24 p-5"
              key={value}
            >
              <p className="font-display text-3xl font-black text-white">
                {value}
              </p>
              <p className="mt-2 text-sm text-white/52">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
