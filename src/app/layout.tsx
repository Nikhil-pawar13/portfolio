import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";

const SITE_URL = "https://portfolio-ten-beta-giz7qbypuj.vercel.app";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Nikhil Pawar — Full-Stack Developer & CS Student",
  description:
    "Software engineering portfolio of Nikhil Pawar. Computer Science undergraduate focused on Next.js, TypeScript, full-stack web applications, and local-first browser tools.",
  keywords: [
    "Nikhil Pawar",
    "Software Engineer",
    "Full-Stack Developer",
    "Computer Science",
    "Next.js",
    "TypeScript",
    "React",
    "Portfolio",
  ],
  authors: [{ name: "Nikhil Pawar", url: "https://github.com/Nikhil-pawar13" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Nikhil Pawar — Full-Stack Developer & CS Student",
    description:
      "Full-Stack Developer building fast, practical web applications with Next.js, TypeScript, and PostgreSQL.",
    url: "/",
    siteName: "Nikhil Pawar",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nikhil Pawar — Full-Stack Developer & CS Student",
    description:
      "Full-Stack Developer building fast, practical web applications with Next.js, TypeScript, and PostgreSQL.",
  },
};

export const viewport: Viewport = {
  themeColor: "#07070A",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${instrumentSerif.variable} scroll-smooth dark`}
    >
      <body className="bg-[#07070A] text-[#F4F1EA] font-sans antialiased selection:bg-[#DC2626]/35 selection:text-[#F4F1EA] min-h-screen overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
