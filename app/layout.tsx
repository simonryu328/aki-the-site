import type { Metadata } from "next";
import { VT323, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const vt323 = VT323({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-vt323",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aki",
  description: "Your quiet companion in a noisy universe",
  openGraph: {
    title: "Aki",
    description: "Your quiet companion in a noisy universe",
    images: [
      {
        url: "/artworks_for_inspiration/spaceship_warp_travel.PNG",
        width: 1200,
        height: 630,
        alt: "Spacewarp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aki",
    description: "Your quiet companion in a noisy universe",
    images: ["/artworks_for_inspiration/spaceship_warp_travel.PNG"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${vt323.variable} ${jetbrainsMono.variable} font-sans antialiased bg-black text-cream`}>
        {children}
      </body>
    </html>
  );
}
