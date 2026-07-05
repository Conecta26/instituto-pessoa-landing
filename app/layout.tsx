import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Instituto Pessoa | Pesquisa clínica, educação e impacto social",
  description:
    "O Instituto Pessoa conecta ciência, profissionais, instituições, pacientes e sociedade por meio da educação, pesquisa, consultoria, literacia e advocacy em pesquisa clínica.",
  keywords: [
    "Instituto Pessoa",
    "pesquisa clínica",
    "educação em pesquisa clínica",
    "coordenação de estudos clínicos",
    "literacia em pesquisa clínica",
    "advocacy em saúde",
    "formação em pesquisa clínica",
    "Método Pessoa",
    "COORDENA",
    "consultoria em pesquisa clínica"
  ],
  openGraph: {
    title: "Instituto Pessoa | Pesquisa clínica, educação e impacto social",
    description:
      "Ciência, formação e impacto social em pesquisa clínica, com pessoas no centro.",
    type: "website",
    locale: "pt_BR",
    images: [
      {
        url: "/images/logo-assinatura.jpeg",
        width: 1052,
        height: 618,
        alt: "Instituto Pessoa - A ciência acontece por pessoas"
      }
    ]
  },
  icons: {
    icon: "/images/simbolo.png",
    apple: "/images/simbolo.png"
  },
  metadataBase: new URL("https://institutopessoa.com")
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} ${cormorant.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
