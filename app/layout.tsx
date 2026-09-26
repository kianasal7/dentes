import type { Metadata } from "next";
import { Lora } from "next/font/google";
import "./globals.css";
import "./brand.css";

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DENTÉS",
  description: "The network for modern dentistry.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={lora.variable}>
      <body>{children}</body>
    </html>
  );
}
