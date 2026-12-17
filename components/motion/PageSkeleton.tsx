"use client";

import { Skeleton } from "@mantine/core";
import { useReducedMotion } from "@mantine/hooks";
import { useI18n } from "@/lib/i18n/I18nProvider";
import classes from "./motion.module.css";

type Variant = "dashboard" | "grid" | "list" | "cards" | "detail";

function Header({ animate }: { animate: boolean }) {
  return (
    <div className="flex flex-col gap-2">
      <Skeleton height={30} width={220} radius="md" animate={animate} />
      <Skeleton height={14} width={320} maw="80%" radius="xl" animate={animate} />
    </div>
  );
}

/**
 * Esqueleto de página usado nos loading.tsx: mesmo contorno do conteúdo real
 * (cabeçalho, grade ou lista), para a troca não pular. O conteúdo entra com
 * fade (sb-rise), fechando a passagem do esqueleto para a página.
 */
export function PageSkeleton({ variant }: { variant: Variant }) {
  const reduceMotion = useReducedMotion();
  const animate = !reduceMotion;
  const { t } = useI18n();

  return (
    <section
      className={`mx-auto flex w-full max-w-6xl flex-col gap-6 px-2 py-6 sm:px-4 ${classes.skeletonFade}`}
      aria-busy="true"
      aria-live="polite"
    >
      <span className="sr-only">{t("common.loading")}</span>
      <Header animate={animate} />

      {variant === "dashboard" ? (
        <>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {Array.from({ length: 4 }, (_, i) => (
              <Skeleton key={i} height={104} radius="lg" animate={animate} />
            ))}
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {Array.from({ length: 4 }, (_, i) => (
              <Skeleton key={i} height={180} radius="lg" animate={animate} />
            ))}
          </div>
        </>
      ) : null}

      {variant === "grid" ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="overflow-hidden rounded-xl border border-[var(--sb-line)]">
              <Skeleton height={150} radius={0} animate={animate} />
              <div className="flex flex-col gap-2 p-3">
                <Skeleton height={16} width="60%" animate={animate} />
                <Skeleton height={12} width="85%" animate={animate} />
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {variant === "cards" ? (
        <>
          <Skeleton height={190} radius="lg" animate={animate} />
          <div className="grid grid-cols-3 gap-2 sm:gap-6 md:grid-cols-4 lg:grid-cols-6">
            {Array.from({ length: 12 }, (_, i) => (
              <div key={i} className="flex flex-col gap-2">
                <Skeleton className="aspect-[63/88]" h="auto" radius="md" animate={animate} />
                <Skeleton height={12} width="70%" animate={animate} />
              </div>
            ))}
          </div>
        </>
      ) : null}

      {variant === "detail" ? (
        <div className="grid gap-6 md:grid-cols-[minmax(0,280px)_1fr]">
          <Skeleton className="aspect-[63/88]" h="auto" maw={280} radius="lg" animate={animate} />
          <div className="flex flex-col gap-3">
            {Array.from({ length: 5 }, (_, i) => (
              <Skeleton key={i} height={i === 0 ? 24 : 48} width={i === 0 ? "50%" : "100%"} radius="md" animate={animate} />
            ))}
          </div>
        </div>
      ) : null}

      {variant === "list" ? (
        <div className="flex flex-col gap-3">
          {Array.from({ length: 6 }, (_, i) => (
            <Skeleton key={i} height={64} radius="lg" animate={animate} />
          ))}
        </div>
      ) : null}
    </section>
  );
}
