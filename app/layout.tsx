import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import '@fontsource/sora/400.css'
import '@fontsource/sora/600.css'
import "./globals.css";
import GlassCursor from "./components/GlassCursor";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nalendra - Portfolio",
  description: "Personal portfolio of Nalendra fadila, a passionate UI/UX designer and frontend developer.",
  icons: [
    {
      rel: "icon",
      url: "/images/logo.png",
      type: "image/png",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="font-[Sora] bg-[#07090F] text-white">
        <GlassCursor />
        {children}
      </body>
    </html>
  );
}
