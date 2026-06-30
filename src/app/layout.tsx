import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "James Ebukeley Forson | Data Analytics & IT Professional",
  description:
    "Portfolio of James Ebukeley Forson — analytically minded IT and data professional with 15+ years of experience in health informatics, data reporting, and record management across the UK and Ghana.",
  keywords: [
    "Data Analytics",
    "IT Professional",
    "Health Informatics",
    "Data Analyst",
    "James Forson",
    "Public Health",
  ],
  authors: [{ name: "James Ebukeley Forson" }],
  openGraph: {
    title: "James Ebukeley Forson | Data Analytics & IT Professional",
    description:
      "15+ years in health data, informatics and IT — now based in Paisley, Scotland.",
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
      className={`${inter.variable} ${syne.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0A0F1E] text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
