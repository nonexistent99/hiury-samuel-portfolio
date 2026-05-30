"use client";

import { motion } from "framer-motion";
import { Activity, Bot, Database, Sparkles } from "lucide-react";

import { SmartImage } from "@/components/visuals/smart-image";
import { cn } from "@/lib/utils";

function ProfileFallback() {
  return (
    <div className="relative h-full min-h-[520px] overflow-hidden rounded-[8px] bg-[#04070d]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_24%,rgba(56,189,248,0.23),transparent_30%),linear-gradient(145deg,rgba(255,255,255,0.08),transparent_42%)]" />
      <div className="absolute left-8 top-8 h-36 w-24 rounded-full border border-sky-300/20 blur-[1px]" />
      <div className="absolute bottom-0 left-1/2 h-[78%] w-[64%] -translate-x-1/2 rounded-t-full bg-gradient-to-b from-white/14 via-white/[0.06] to-transparent shadow-[0_-20px_80px_rgba(56,189,248,0.16)]" />
      <div className="absolute bottom-0 left-1/2 h-[58%] w-[78%] -translate-x-1/2 rounded-t-[48%] bg-gradient-to-b from-slate-950/70 via-black/90 to-black" />
      <div className="absolute left-1/2 top-[22%] grid size-32 -translate-x-1/2 place-items-center rounded-full border border-white/10 bg-black/55 shadow-glow backdrop-blur">
        <span className="font-display text-4xl font-black text-white">HB</span>
      </div>
      <div className="absolute bottom-8 left-8 right-8 rounded-[8px] border border-white/10 bg-black/45 p-4 backdrop-blur-xl">
        <p className="font-display text-lg font-semibold text-white">
          Hiury Samuel Brandão
        </p>
        <p className="mt-1 text-sm text-white/55">
          Gestão, IA, automação e sistemas digitais.
        </p>
      </div>
    </div>
  );
}

const floatingStats = [
  { icon: Bot, label: "IA aplicada", value: "Business" },
  { icon: Database, label: "Dados", value: "Decisão" },
  { icon: Activity, label: "Operação", value: "Escala" },
];

export function ProfileFrame() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      <div className="absolute -inset-7 rounded-[8px] bg-sky-500/10 blur-3xl" />
      <div className="absolute left-7 top-8 z-20 hidden rounded-[8px] border border-white/10 bg-black/42 px-4 py-3 shadow-panel backdrop-blur-xl sm:block">
        <div className="flex items-center gap-2 text-xs text-white/62">
          <Sparkles className="size-4 text-cyan-300" />
          Builder mode
        </div>
      </div>
      <div className="relative overflow-hidden rounded-[8px] border border-white/10 bg-white/[0.045] p-2 shadow-panel backdrop-blur">
        <div className="relative min-h-[520px] overflow-hidden rounded-[8px] border border-white/10">
          <SmartImage
            src="/images/hiury-profile.png"
            alt="Foto profissional de Hiury Samuel Brandão"
            loading="eager"
            className="object-[50%_28%]"
            fallback={<ProfileFallback />}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/12 to-transparent" />
          <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
        </div>
      </div>

      <div className="absolute -bottom-7 left-4 right-4 z-20 grid gap-2 sm:left-8 sm:right-8 sm:grid-cols-3">
        {floatingStats.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.12, duration: 0.6 }}
              className={cn(
                "rounded-[8px] border border-white/10 bg-[#06101b]/85 p-3 shadow-panel backdrop-blur-xl",
                index === 1 && "hidden sm:block",
              )}
              key={item.label}
            >
              <Icon className="mb-3 size-4 text-sky-300" />
              <p className="text-[11px] text-white/45">{item.label}</p>
              <p className="mt-1 text-sm font-semibold text-white">
                {item.value}
              </p>
            </motion.div>
          );
        })}
      </div>

      <div className="pointer-events-none absolute -right-8 top-16 hidden size-44 rounded-full border border-sky-300/20 sm:block">
        <div className="absolute inset-4 animate-orbit rounded-full border border-cyan-300/16" />
        <div className="absolute left-1/2 top-0 size-2 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_24px_rgba(103,232,249,0.8)]" />
      </div>
    </motion.div>
  );
}
