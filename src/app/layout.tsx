import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { ThemeToggle } from "@/components/theme-toggle";
import { Analytics } from "@vercel/analytics/next";

const interTight = Inter_Tight({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "700", "800", "900"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Ian Luddy — Software Engineer",
  description:
    "Ian Luddy, Software Engineer based in Galway. Shipping AI-first with Claude Code, Claude Design and Conductor.",
  authors: [{ name: "Ian Luddy" }],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
  metadataBase: new URL("https://ianluddy.com"),
  alternates: {
    canonical: "https://ianluddy.com",
  },
  openGraph: {
    title: "Ian Luddy — Software Engineer",
    description: "Ian Luddy, Software Engineer based in Galway. Shipping AI-first with Claude Code, Claude Design and Conductor.",
    url: "https://ianluddy.com",
    siteName: "Ian Luddy",
    locale: "en_IE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={interTight.variable}
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          {children}
          <ThemeToggle />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
