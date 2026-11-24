import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";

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
  title: "FUSION — Nikhil Pawar | Creative Digital Portfolio",
  description:
    "Where technology meets imagination. The creative engineering and software portfolio of Nikhil Pawar, Computer Science Student & Developer.",
  keywords: [
    "Nikhil Pawar",
    "FUSION",
    "Computer Science",
    "Creative Technologist",
    "Frontend Developer",
    "Next.js",
    "React",
    "Software Portfolio",
  ],
  authors: [{ name: "Nikhil Pawar" }],
  openGraph: {
    title: "FUSION — Nikhil Pawar | Creative Digital Portfolio",
    description:
      "Where technology meets imagination. Personal portfolio of Nikhil Pawar.",
    type: "website",
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0B0A",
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
      <body className="bg-[#0B0B0A] text-[#F1EEE8] font-sans antialiased selection:bg-[#8C2634] selection:text-[#F1EEE8] min-h-screen overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
