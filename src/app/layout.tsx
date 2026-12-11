import type { Metadata } from "next";
import {
  DM_Sans, Figtree, Geist, Geist_Mono, Inter, JetBrains_Mono, Manrope, Outfit,
  Playfair_Display, Space_Grotesk,
} from "next/font/google";
import { ThemeProvider } from "@/components/shell/theme-provider";
import "./globals.css";

/** The families this clone loads; src/lib/fonts-manifest.ts lists them all. */
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"] });
const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"] });
const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"] });
const playfair = Playfair_Display({ variable: "--font-playfair-display", subsets: ["latin"] });
const jetbrainsMono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const FONT_VARIABLES = [
  inter, geist, manrope, figtree, dmSans, outfit, spaceGrotesk, playfair, jetbrainsMono, geistMono,
]
  .map((font) => font.variable)
  .join(" ");

export const metadata: Metadata = {
  title: "Design OS",
  description: "Edit your design system's tokens and variants, then export a registry.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={FONT_VARIABLES} suppressHydrationWarning>
      <body suppressHydrationWarning>
        {/* .shell carries the chrome token layer. It stays off <html> on purpose:
            its 11px font-size would otherwise become the root rem. */}
        <ThemeProvider>
          <div className="shell">{children}</div>
        </ThemeProvider>
      </body>
    </html>
  );
}
