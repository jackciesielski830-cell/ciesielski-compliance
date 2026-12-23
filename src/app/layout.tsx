import type { Metadata } from "next";
import { Source_Sans_3, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Jack Ciesielski | Life, Health & Disability Insurance Regulatory Compliance & Filing Consultant",
  description:
    "Independent Life, Health & Disability Insurance Regulatory Compliance & Filing Consultant supporting carriers, TPAs, MGAs, and insurtechs with SERFF, Florida I-File, IIPRC, and 50-state product filings.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${sourceSans.variable} ${sourceSerif.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
