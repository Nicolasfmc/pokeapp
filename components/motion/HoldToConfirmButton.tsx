"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Button, type ButtonProps } from "@mantine/core";
import { useI18n } from "@/lib/i18n/I18nProvider";
import classes from "./motion.module.css";

type HoldToConfirmButtonProps = Omit<ButtonProps, "children"> & {
  children: React.ReactNode;
  /** Chamado só depois de segurar até o fim. */
  onConfirm: () => void;
  /** Tempo de pressão necessário (ms). */
  holdMs?: number;
  "aria-label"?: string;
  disabled?: boolean;
};

/**
 * Botão para ações destrutivas: o usuário segura (mouse, toque, Enter ou
 * Espaço) até a barra encher. Um clique rápido não apaga nada; mostra a dica
 * "Segure para confirmar" no lugar do texto.
 */
export function HoldToConfirmButton({
  children,
  onConfirm,
  holdMs = 900,
  disabled,
  loading,
  className,
  style,
  ...buttonProps
}: HoldToConfirmButtonProps) {
  const { t } = useI18n();
  const hintId = useId();
  const [holding, setHolding] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hintTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const startedAt = useRef(0);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
      if (hintTimer.current) clearTimeout(hintTimer.current);
    },
    [],
  );

  // Depois de confirmar, volta ao estado normal quando a ação termina.
  useEffect(() => {
    if (!loading && confirmed) {
      const id = setTimeout(() => setConfirmed(false), 400);
      return () => clearTimeout(id);
    }
  }, [loading, confirmed]);

  const inactive = disabled || loading || confirmed;

  function start() {
    if (inactive || timer.current) return;
    startedAt.current = Date.now();
    setShowHint(false);
    setHolding(true);
    timer.current = setTimeout(() => {
      timer.current = null;
      setHolding(false);
      setConfirmed(true);
      if (typeof navigator !== "undefined" && "vibrate" in navigator) {
        navigator.vibrate?.(12);
      }
      onConfirm();
    }, holdMs);
  }

  function cancel() {
    if (!timer.current) return;
    clearTimeout(timer.current);
    timer.current = null;
    setHolding(false);
    // Soltou cedo: ensina o gesto em vez de não fazer nada.
    if (Date.now() - startedAt.current < holdMs) {
      setShowHint(true);
      if (hintTimer.current) clearTimeout(hintTimer.current);
      hintTimer.current = setTimeout(() => setShowHint(false), 1800);
    }
  }

  return (
    <Button
      {...buttonProps}
      type="button"
      disabled={disabled}
      loading={loading}
      className={`${classes.hold} ${className ?? ""}`}
      style={{ ...(style as React.CSSProperties), ["--hold-ms" as string]: `${holdMs}ms` }}
      data-holding={holding || undefined}
      data-confirmed={confirmed || undefined}
      aria-describedby={hintId}
      onPointerDown={(event) => {
        if (event.button !== 0) return;
        event.currentTarget.setPointerCapture?.(event.pointerId);
        start();
      }}
      onPointerUp={cancel}
      onPointerCancel={cancel}
      onPointerLeave={cancel}
      onContextMenu={(event) => event.preventDefault()}
      onKeyDown={(event) => {
        if ((event.key === "Enter" || event.key === " ") && !event.repeat) {
          event.preventDefault();
          start();
        }
      }}
      onKeyUp={(event) => {
        if (event.key === "Enter" || event.key === " ") cancel();
      }}
      onBlur={cancel}
      onClick={(event) => event.preventDefault()}
    >
      <span className={classes.holdFill} aria-hidden />
      <span aria-live="polite">{showHint ? t("common.holdToConfirm") : children}</span>
      <span id={hintId} hidden>
        {t("common.holdHint")}
      </span>
    </Button>
  );
}
