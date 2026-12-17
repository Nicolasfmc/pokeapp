"use client";

import Link from "next/link";
import {
  AppShell,
  Burger,
  Group,
  Switch,
  Text,
  useComputedColorScheme,
  useMantineColorScheme,
} from "@mantine/core";
import { useDisclosure, useMounted } from "@mantine/hooks";
import { AppNav } from "@/components/shell/AppNav";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { LanguageSwitcher } from "@/components/shell/LanguageSwitcher";
import { SearchExpand } from "@/components/shell/SearchExpand";

function SunIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="5" fill="#e08a1c" />
      <path
        d="M12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"
        stroke="#e08a1c"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" aria-hidden>
      <path d="M21 13.5A9 9 0 1 1 10.5 3a7 7 0 0 0 10.5 10.5Z" fill="#425a71" />
    </svg>
  );
}

// The server always renders light. To avoid a hydration mismatch (which forces
// a client re-render and leaves duplicated Mantine styles, e.g. a stuck navbar),
// the switch renders "off" until mounted and only then reads the real scheme.
function ColorSchemeToggle() {
  const { setColorScheme } = useMantineColorScheme();
  const computed = useComputedColorScheme("light");
  const mounted = useMounted();
  const { t } = useI18n();
  const dark = mounted && computed === "dark";

  return (
    <Switch
      size="md"
      color="ink"
      checked={dark}
      onChange={(event) => setColorScheme(event.currentTarget.checked ? "dark" : "light")}
      aria-label={t("shell.darkTheme")}
      title={t("shell.toggleTheme")}
      thumbIcon={dark ? <MoonIcon /> : <SunIcon />}
    />
  );
}

export function AppShellLayout({ children }: { children: React.ReactNode }) {
  const [opened, { toggle, close }] = useDisclosure(false);
  const { t } = useI18n();

  return (
    <AppShell
      header={{ height: 64 }}
      navbar={{
        width: 260,
        breakpoint: "sm",
        collapsed: { mobile: !opened },
      }}
      padding="md"
      className="min-h-screen"
    >
      <AppShell.Header className="border-b border-[var(--sb-line)] bg-[var(--sb-header)]/90 backdrop-blur-md">
        <Group h="100%" px="md" justify="space-between">
          <Group gap="sm">
            <Burger
              opened={opened}
              onClick={toggle}
              hiddenFrom="sm"
              size="sm"
              aria-label={t("shell.openNav")}
            />
            <Text
              component={Link}
              href="/"
              onClick={close}
              className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold tracking-tight text-[var(--sb-ink)] no-underline"
            >
              SleeveBuild
            </Text>
          </Group>
          <Group gap={8} wrap="nowrap">
            <SearchExpand />
            <LanguageSwitcher />
            <ColorSchemeToggle />
          </Group>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar className="border-r border-[var(--sb-line)] bg-[var(--sb-nav)]">
        <AppShell.Section grow>
          <AppNav onNavigate={close} />
        </AppShell.Section>
      </AppShell.Navbar>

      <AppShell.Main className="bg-transparent">{children}</AppShell.Main>
    </AppShell>
  );
}
