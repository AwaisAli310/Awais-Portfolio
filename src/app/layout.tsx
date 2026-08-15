import type { Metadata } from "next";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Muhammad Awais — Software Engineer & Full-Stack / Mobile Developer",
  description:
    "Portfolio of Muhammad Awais, a Lahore-based Software Engineering graduate building full-stack web and mobile applications with React, Next.js, React Native, Flutter, and Node.js/NestJS.",
  keywords: [
    "Muhammad Awais",
    "Software Engineer",
    "Full Stack Developer",
    "React Native Developer",
    "Flutter Developer",
    "Next.js Developer",
    "Lahore",
  ],
  authors: [{ name: "Muhammad Awais" }],
  openGraph: {
    title: "Muhammad Awais — Software Engineer & Full-Stack / Mobile Developer",
    description:
      "Full-stack & mobile app developer in Lahore, Pakistan. React, Next.js, React Native, Flutter, Node.js/NestJS.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="min-h-screen antialiased overflow-x-hidden flex flex-col relative">
        <div className="pointer-events-none fixed inset-0 star-dust opacity-30" aria-hidden="true" />
        <div
          className="pointer-events-none fixed inset-0 opacity-70"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(circle at 18% 20%, rgba(92,116,255,0.18), transparent 24%), radial-gradient(circle at 82% 14%, rgba(110,243,196,0.18), transparent 20%), radial-gradient(circle at 50% 76%, rgba(255,255,255,0.07), transparent 28%)",
          }}
        />
        <Nav />
        <main className="flex-1 relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
