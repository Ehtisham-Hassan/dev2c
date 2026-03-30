import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { LoaderProvider } from "@/components/ui/PageLoader";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "AGI Solution — AI-Powered Web, Automation & AI Agents",
  description:
    "AGI Solution builds intelligent AI-powered web applications, automation systems, and custom AI agents that scale your business. Get your first working prototype in 2 weeks.",
  keywords: [
    "AI development",
    "AI agents",
    "web automation",
    "LLM integration",
    "Next.js development",
    "AI solutions Pakistan",
  ],
  authors: [{ name: "AGI Solution" }],
  openGraph: {
    title: "AGI Solution — Build with AI",
    description:
      "AI-powered web solutions, automation systems & intelligent agents — built to scale.",
    type: "website",
    locale: "en_US",
    siteName: "AGI Solution",
  },
  twitter: {
    card: "summary_large_image",
    title: "AGI Solution — Build with AI",
    description:
      "AI-powered web solutions, automation systems & intelligent agents — built to scale.",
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
      suppressHydrationWarning
      className={`${inter.variable} ${plusJakarta.variable}`}
    >
      <body className="antialiased" suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange={false}
        >
          <LoaderProvider>
            {children}
          </LoaderProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
