"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";

import { cn } from "@/lib/utils";

type SmartImageProps = {
  src: string;
  alt: string;
  className?: string;
  fallback: ReactNode;
  loading?: "lazy" | "eager";
  sizes?: string;
};

export function SmartImage({
  src,
  alt,
  className,
  fallback,
  loading = "lazy",
  sizes = "(min-width: 1024px) 52vw, 100vw",
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <>{fallback}</>;
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={loading === "eager"}
      sizes={sizes}
      onError={() => setFailed(true)}
      className={cn("h-full w-full object-cover", className)}
    />
  );
}
