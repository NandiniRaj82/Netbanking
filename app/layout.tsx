import type { Metadata } from "next";
import { Archivo, Chivo_Mono, Roboto, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const chivoMono = Chivo_Mono({
  variable: "--font-chivo",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "N7 — The New Foundation of Modern Banking",
  description:
    "N7 drives innovation and growth, providing seamless customer experience and operational excellence for financial institutions worldwide.",
  keywords: ["banking", "fintech", "core banking", "digital banking", "N7", "CB7"],
  authors: [{ name: "N7 Team" }],
  openGraph: {
    title: "N7 — The New Foundation of Modern Banking",
    description:
      "N7 drives innovation and growth, providing seamless customer experience and operational excellence.",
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
      className={`${archivo.variable} ${chivoMono.variable} ${roboto.variable} ${plusJakartaSans.variable}`}
    >
      <body className="bg-n7-black text-n7-white antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
