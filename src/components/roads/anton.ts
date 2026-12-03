import localFont from "next/font/local";

// Condensed display lettering used only by the campaign map area (TXT:49); Anton, OFL 1.1.
export const anton = localFont({
  src: "../../../node_modules/@fontsource/anton/files/anton-latin-400-normal.woff2",
  variable: "--font-anton", weight: "400", display: "swap",
});
