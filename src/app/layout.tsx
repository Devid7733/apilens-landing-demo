import type { Metadata } from "next";
import { Poppins, Figtree, Instrument_Sans } from "next/font/google";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import "./globals.css";
import { cn } from "@/lib/utils";
import "aos/dist/aos.css";
import { DemoDialogProvider } from "@/components/landing-page/DemoDialog";
import AOSProvider from "@/components/providers/AOSProvider";
import { Toaster } from "@/components/ui/sonner";

const instrumentSansHeading = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
});

const figtree = Figtree({ subsets: ["latin"], variable: "--font-sans" });

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppin",
});

export const metadata: Metadata = {
  title: {
    template: "APILens | %s",
    default: "APILens",
  },
  description:
    "Gain deep insights into your API ecosystem with real-time monitoring and advanced analytics.",
  alternates: {
    canonical: "/",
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
      data-scroll-behavior="smooth"
      className={cn(
        "h-full",
        "antialiased",
        "font-sans",
        figtree.variable,
        poppins.variable,
        instrumentSansHeading.variable,
      )}
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        <AOSProvider />
        <Toaster position="top-center" />
        <AppRouterCacheProvider>
          <DemoDialogProvider>{children}</DemoDialogProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
