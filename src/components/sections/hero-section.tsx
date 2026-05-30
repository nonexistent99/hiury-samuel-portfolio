"use client";

import { ArrowDownRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { ProfileFrame } from "@/components/visuals/profile-frame";
import { heroBadges } from "@/lib/site";

type HeroSectionProps = {
  bookingSectionHref?: string;
};

export function HeroSection({
  bookingSectionHref = "#agendamento",
}: HeroSectionProps) {

  return (
    <section
      id="inicio"
      className="relative overflow-hidden pb-24 pt-28 sm:pb-32 sm:pt-32 lg:pb-36"
    >
      <div className="absolute inset-0 bg-radial-noise" />
      <div className="absolute left-1/2 top-24 h-px w-[calc(100vw-2rem)] max-w-[72rem] -translate-x-1/2 bg-gradient-to-r from-transparent via-sky-300/30 to-transparent" />
      <div className="section-shell relative grid items-center gap-12 lg:grid-cols-[0.94fr_1.06fr] lg:gap-16">
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 max-w-3xl"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-[8px] border border-white/10 bg-white/[0.055] px-3 py-2 text-xs font-semibold text-white/72 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur">
            <span className="size-2 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(103,232,249,0.8)]" />
            19 anos, 5 anos construindo no mercado
          </div>

          <h1 className="text-balance font-display text-4xl font-black leading-[1.04] text-white sm:text-6xl lg:text-7xl">
            Construindo sistemas, automações e operações digitais com IA.
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-white/66 sm:text-lg">
            Sou Hiury Samuel Brandão, gestor de marketing e desenvolvedor
            especializado em inteligência artificial, análise de mercado,
            vendas, dados e criação de sistemas que unem estratégia, automação
            e crescimento.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {heroBadges.map((badge) => (
              <Chip key={badge}>{badge}</Chip>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href={bookingSectionHref}>
                Agendar uma conversa
                <ArrowUpRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="#projetos">
                Ver projetos
                <ArrowDownRight />
              </Link>
            </Button>
          </div>

        </motion.div>

        <ProfileFrame />

        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="grid min-w-0 gap-3 sm:grid-cols-3 lg:col-start-1 lg:row-start-2 lg:max-w-3xl"
        >
          {[
            "Marketing com lógica de produto",
            "IA aplicada a operação real",
            "Dados conectados à execução",
          ].map((item) => (
            <div
              className="flex items-start gap-3 rounded-[8px] border border-white/10 bg-white/[0.04] p-3 text-sm text-white/68 backdrop-blur"
              key={item}
            >
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-cyan-300" />
              <span>{item}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
