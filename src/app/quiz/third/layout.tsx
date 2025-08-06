import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import '../index.css'

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Movie & Pop Culture Truvia",
  description: "This site is a ini quiz for you",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
   <section className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      {children}
    </section>
  );
}
