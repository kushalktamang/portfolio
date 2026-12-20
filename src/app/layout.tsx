import buildMetadata from "@/config/metadata";
import PORTFOLIO from "@/config/portfolio";

import "./globals.css";
import type { Metadata } from "next";
import { Arimo, Instrument_Serif, Space_Grotesk } from "next/font/google";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-instrument-serif",
});

const arimo = Arimo({
  variable: "--font-arimo",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(PORTFOLIO.url),
  title: {
    default: `${PORTFOLIO.name} | ${PORTFOLIO.role}`,
    template: `%s | ${PORTFOLIO.name}`,
  },
  description: PORTFOLIO.description,
  applicationName: PORTFOLIO.userName,
  authors: [{ name: PORTFOLIO.name, url: PORTFOLIO.url }],
  creator: PORTFOLIO.name,
  keywords: ["software engineer", "software developer", "backend", "frontend"],
  formatDetection: { email: false, address: false, telephone: false },
  ...buildMetadata({
    title: `${PORTFOLIO.name} | ${PORTFOLIO.role}`,
    description: PORTFOLIO.description,
    path: "/",
  }),
};

function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${arimo.variable} ${spaceGrotesk.variable} ${instrumentSerif.variable}`}
      suppressHydrationWarning
    >
      <body className="h-full min-h-full antialiased flex flex-col">{children}</body>
    </html>
  );
}

export default RootLayout;
