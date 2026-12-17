"use client";

import { useEffect, useRef, useState } from "react";
import { Button, type ButtonProps } from "@mantine/core";
import classes from "./motion.module.css";

type ProgressButtonProps = Omit<ButtonProps, "loading"> & {
  /** true enquanto a ação roda. */
  pending: boolean;
  /** Texto mostrado durante a ação (ex.: "Importando…"). */
  pendingLabel: React.ReactNode;
  type?: "button" | "submit";
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  form?: string;
};

/**
 * Botão que vira barra de progresso: ao enviar, o próprio botão enche da
 * esquerda para a direita (rápido no começo, devagar perto do fim) e completa
 * quando a resposta chega. Substitui o spinner, que não diz se falta muito.
 */
export function ProgressButton({
  pending,
  pendingLabel,
  children,
  className,
  disabled,
  ...buttonProps
}: ProgressButtonProps) {
  const [progress, setProgress] = useState(0);
  const [finishing, setFinishing] = useState(false);
  const wasPending = useRef(false);

  useEffect(() => {
    let frame = 0;
    let timeout: ReturnType<typeof setTimeout> | undefined;
    if (pending && !wasPending.current) {
      wasPending.current = true;
      // Dois frames: o 0% precisa ser pintado antes de animar até 90%.
      frame = requestAnimationFrame(() => {
        setFinishing(false);
        setProgress(0);
        frame = requestAnimationFrame(() => setProgress(0.9));
      });
    } else if (!pending && wasPending.current) {
      wasPending.current = false;
      frame = requestAnimationFrame(() => {
        setFinishing(true);
        setProgress(1);
      });
      timeout = setTimeout(() => {
        setFinishing(false);
        setProgress(0);
      }, 600);
    }
    return () => {
      cancelAnimationFrame(frame);
      if (timeout) clearTimeout(timeout);
    };
  }, [pending]);

  return (
    <Button
      {...buttonProps}
      disabled={disabled}
      className={`${classes.progress} ${className ?? ""}`}
      data-active={pending || undefined}
      data-finishing={finishing || undefined}
      aria-busy={pending || undefined}
      // Não desabilita durante o envio para não perder o foco, mas ignora cliques.
      onClick={(event) => {
        if (pending) {
          event.preventDefault();
          return;
        }
        buttonProps.onClick?.(event);
      }}
      style={{ ["--progress" as string]: progress }}
    >
      <span className={classes.progressTrack} aria-hidden>
        <span className={classes.progressBar} />
      </span>
      <span className={classes.progressLabel} aria-live="polite">
        {pending ? pendingLabel : children}
      </span>
    </Button>
  );
}
