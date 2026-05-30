"use client";

import { motion } from "framer-motion";
import { Activity, Bot, Database, Sparkles } from "lucide-react";
import Image from "next/image";

const floatingStats = [
  { icon: Bot, label: "IA aplicada", value: "Business" },
  { icon: Database, label: "Dados", value: "Decisão" },
  { icon: Activity, label: "Operação", value: "Escala" },
];

export function ProfileFrame() {
  return (
    <motion.div
      initial={false}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 row-span-1 w-[calc(100%-1rem)] min-w-0 max-w-[22rem] justify-self-center md:w-full md:max-w-[560px] lg:row-span-2 lg:max-w-none"
      data-hero-frame
    >
      <div className="pointer-events-none absolute -inset-6 hidden rounded-3xl bg-sky-500/12 blur-3xl sm:block" />
      <div className="absolute left-5 top-5 z-20 hidden rounded-2xl border border-white/10 bg-black/45 px-4 py-3 shadow-panel backdrop-blur-xl sm:block">
        <div className="flex items-center gap-2 text-xs text-white/62">
          <Sparkles className="size-4 text-cyan-300" />
          Builder mode
        </div>
      </div>

      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] p-2 shadow-2xl shadow-sky-950/50 backdrop-blur">
        <div className="relative aspect-[4/5] min-h-0 overflow-hidden rounded-[22px] border border-white/10 bg-slate-950 sm:min-h-[560px] lg:min-h-[620px]">
          <Image
            src="/images/hiury-portrait.png"
            alt="Foto profissional de Hiury Samuel Brandão"
            width={1154}
            height={1536}
            priority
            sizes="(min-width: 1024px) 48vw, 100vw"
            className="h-full w-full object-cover"
            style={{
              display: "block",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 24%",
              width: "100%",
            }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/28 via-transparent to-transparent" />
          <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
        </div>
      </div>

      <div className="relative z-20 mt-4 grid gap-3 sm:grid-cols-3">
        {floatingStats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              className="rounded-2xl border border-white/10 bg-[#06101b]/88 p-4 shadow-panel backdrop-blur-xl"
              data-hero-stat={item.label}
              key={item.label}
            >
              <Icon className="mb-3 size-4 text-sky-300" />
              <p className="text-[11px] text-white/45">{item.label}</p>
              <p className="mt-1 text-sm font-semibold text-white">
                {item.value}
              </p>
            </div>
          );
        })}
      </div>

      <div className="pointer-events-none absolute -right-6 top-16 hidden size-44 rounded-full border border-sky-300/20 lg:block">
        <div className="absolute inset-4 animate-orbit rounded-full border border-cyan-300/16" />
        <div className="absolute left-1/2 top-0 size-2 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_24px_rgba(103,232,249,0.8)]" />
      </div>
    </motion.div>
  );
}
