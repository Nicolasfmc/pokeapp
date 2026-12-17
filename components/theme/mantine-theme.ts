import {
  Combobox,
  createTheme,
  Menu,
  Popover,
  Switch,
  type MantineColorsTuple,
  type MantineTransition,
} from "@mantine/core";
import themeClasses from "./theme.module.css";

const ember: MantineColorsTuple = [
  "#fff8ef",
  "#ffefd9",
  "#ffd9a8",
  "#ffc174",
  "#ffab4a",
  "#f59a2e",
  "#e08a1c",
  "#bc7112",
  "#98590d",
  "#7a470b",
];

const ink: MantineColorsTuple = [
  "#f2f5f8",
  "#e4eaf0",
  "#c5d2df",
  "#a3b8cd",
  "#7f9bb8",
  "#6485a5",
  "#516f8c",
  "#425a71",
  "#36495c",
  "#0b1624",
];

/**
 * Escala + fade sem transform-origin fixo: a origem vem do CSS
 * (theme.module.css), conforme o lado em que o dropdown abriu.
 */
const originPop: MantineTransition = {
  in: { opacity: 1, transform: "scale(1)" },
  out: { opacity: 0, transform: "scale(0.94)" },
  transitionProperty: "transform, opacity",
};

const dropdownTransition = { transition: originPop, duration: 160, timingFunction: "cubic-bezier(0.2, 0, 0, 1)" };

export const mantineTheme = createTheme({
  primaryColor: "ember",
  colors: {
    ember,
    ink,
  },
  fontFamily: "var(--font-source-sans), ui-sans-serif, sans-serif",
  fontFamilyMonospace: "var(--font-ibm-plex-mono), ui-monospace, monospace",
  headings: {
    fontFamily: "var(--font-space-grotesk), ui-sans-serif, sans-serif",
    fontWeight: "700",
  },
  defaultRadius: "md",
  cursorType: "pointer",
  // Texto branco sobre o laranja (#e08a1c) tinha contraste 2.7:1; com
  // autoContrast os botões/badges preenchidos usam texto escuro (7.6:1).
  autoContrast: true,
  // Transições do Mantine (modais, menus, notificações) somem com prefers-reduced-motion.
  respectReducedMotion: true,
  components: {
    Switch: Switch.extend({
      classNames: {
        root: themeClasses.switchRoot,
        input: themeClasses.switchInput,
        track: themeClasses.switchTrack,
        thumb: themeClasses.switchThumb,
      },
    }),
    Menu: Menu.extend({
      defaultProps: { transitionProps: dropdownTransition },
      classNames: { dropdown: themeClasses.dropdown },
    }),
    Popover: Popover.extend({
      defaultProps: { transitionProps: dropdownTransition },
      classNames: { dropdown: themeClasses.dropdown },
    }),
    Combobox: Combobox.extend({
      defaultProps: { transitionProps: dropdownTransition },
      classNames: { dropdown: themeClasses.dropdown },
    }),
  },
});
