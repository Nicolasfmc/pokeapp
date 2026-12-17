"use client";

import { useState } from "react";
import { FloatingIndicator, Tabs } from "@mantine/core";
import classes from "./motion.module.css";

export type GlideTab = {
  value: string;
  label: React.ReactNode;
};

/**
 * Lista de abas em pílula: o fundo da aba ativa desliza até a aba escolhida.
 * Usar dentro de <Tabs variant="none" value={...}>.
 */
export function GlideTabsList({
  value,
  tabs,
  className,
  "aria-label": ariaLabel,
}: {
  value: string | null;
  tabs: GlideTab[];
  className?: string;
  "aria-label"?: string;
}) {
  const [root, setRoot] = useState<HTMLDivElement | null>(null);
  const [controls, setControls] = useState<Record<string, HTMLButtonElement | null>>({});

  // Mesmo padrão da doc do Mantine: muta o mapa e o setRoot do mount faz o re-render.
  const setControlRef = (key: string) => (node: HTMLButtonElement | null) => {
    controls[key] = node;
    setControls(controls);
  };

  return (
    <Tabs.List ref={setRoot} className={`${classes.pillList} ${className ?? ""}`} aria-label={ariaLabel}>
      {tabs.map((tab) => (
        <Tabs.Tab key={tab.value} value={tab.value} ref={setControlRef(tab.value)} className={classes.pillTab}>
          {tab.label}
        </Tabs.Tab>
      ))}
      <FloatingIndicator
        target={value ? controls[value] : null}
        parent={root}
        className={classes.pillIndicator}
        transitionDuration={260}
      />
    </Tabs.List>
  );
}
