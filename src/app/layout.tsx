import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cherry Bloom Studio | Luxury Nail Art & Cosmetology",
  description:
    "Experience the artistry of luxury nail design at Cherry Bloom Studio. From intricate hand-painted nail art to indulgent spa treatments, discover your perfect look.",
  keywords: [
    "nail art",
    "cosmetology",
    "luxury nails",
    "gel manicure",
    "nail design",
    "spa pedicure",
    "beauty salon",
  ],
  authors: [{ name: "Cherry Bloom Studio" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Cherry Bloom Studio | Luxury Nail Art & Cosmetology",
    description:
      "Experience the artistry of luxury nail design. Book your transformation today.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${montserrat.variable} antialiased bg-background text-foreground font-sans`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
