import type { Metadata } from "next";
import { Space_Grotesk, Inter, Bebas_Neue } from "next/font/google";
import dynamic from "next/dynamic";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Preloader } from "@/components/Preloader";
import { AnimatedCursor } from "@/components/AnimatedCursor";

// Dynamically import ParticlesBackground with SSR disabled to prevent errors
const ParticlesBackground = dynamic(
  () => import("@/components/ParticlesBackground").then((mod) => mod.ParticlesBackground),
  { ssr: false }
);

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hamza Khan | Video Editor & Graphic Designer",
  description: "Professional Video Editor & Graphic Designer crafting motion and visual stories that leave an impact. From cinematic edits to bold brand identities.",
  keywords: ["Video Editor", "Graphic Designer", "Motion Graphics", "Branding", "Hamza Khan"],
  openGraph: {
    title: "Hamza Khan | Video Editor & Graphic Designer",
    description: "Crafting Motion & Design — One Frame at a Time",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${bebasNeue.variable}`}>
      <body className="bg-background text-foreground font-body overflow-x-hidden">
        <Preloader />
        <ParticlesBackground />
        <AnimatedCursor />
        <Navbar />
        <main className="min-h-screen relative z-10">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
