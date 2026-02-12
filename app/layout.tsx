import type { Metadata } from "next";
import { Space_Mono, Inter } from "next/font/google";
import "./globals.css";

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aki",
  description: "Your quiet companion in a noisy universe",
  icons: {
    icon: "/artworks_for_inspiration/saturn.svg",
  },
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
      <body className={`${spaceMono.variable} ${inter.variable} font-sans antialiased bg-black text-cream`}>
        {children}
      </body>
    </html>
  );
}
