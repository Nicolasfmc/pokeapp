"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useI18n } from "@/lib/i18n/I18nProvider";
import classes from "@/components/motion/motion.module.css";

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
      <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Busca rápida de cartas no topo: um ícone que se expande em campo de texto
 * (clique ou tecla "/"), Enter leva para /cards?q=… e Esc fecha.
 */
export function SearchExpand() {
  const { t } = useI18n();
  const router = useRouter();
  const pathname = usePathname();
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  // "/" abre a busca, como em GitHub e Gmail (fora de campos de texto).
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;
      event.preventDefault();
      setOpen(true);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function openSearch() {
    if (!open) {
      // Na página de cartas, começa com o termo já buscado.
      if (pathname === "/cards") {
        setQuery(new URLSearchParams(window.location.search).get("q") ?? "");
      }
      setOpen(true);
    }
    requestAnimationFrame(() => inputRef.current?.focus());
  }

  function close() {
    setOpen(false);
    setQuery("");
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const q = query.trim();
    if (!q) {
      inputRef.current?.focus();
      return;
    }
    router.push(`/cards?q=${encodeURIComponent(q)}`);
    close();
    inputRef.current?.blur();
  }

  return (
    <form
      role="search"
      className={classes.search}
      data-open={open || undefined}
      onSubmit={submit}
      onBlur={(event) => {
        // Fecha ao sair do campo vazio; mantém aberto se o foco ficou dentro.
        if (!event.currentTarget.contains(event.relatedTarget as Node | null) && !query.trim()) {
          close();
        }
      }}
    >
      <button
        type={open ? "submit" : "button"}
        className={classes.searchButton}
        aria-label={open ? t("common.search") : t("shell.searchCards")}
        title={open ? undefined : t("shell.searchShortcut")}
        aria-expanded={open}
        aria-controls={inputId}
        onClick={(event) => {
          if (!open) {
            event.preventDefault();
            openSearch();
          }
        }}
      >
        <SearchIcon />
      </button>
      <label htmlFor={inputId} className="sr-only">
        {t("shell.searchCards")}
      </label>
      <input
        ref={inputRef}
        id={inputId}
        type="search"
        enterKeyHint="search"
        autoComplete="off"
        className={classes.searchInput}
        placeholder={t("shell.searchPlaceholder")}
        value={query}
        tabIndex={open ? 0 : -1}
        aria-hidden={!open}
        onChange={(event) => setQuery(event.currentTarget.value)}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            close();
            inputRef.current?.blur();
          }
        }}
      />
    </form>
  );
}
