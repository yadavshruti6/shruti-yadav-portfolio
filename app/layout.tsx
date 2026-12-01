import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shruti-yadav-portfolio.vercel.app"),
  title: {
    default: "Shruti Yadav — Full Stack Developer | Software Engineer | AI/ML Engineer",
    template: "%s | Shruti Yadav",
  },
  description:
    "Portfolio of Shruti Yadav — B.Tech ECE student at IIIT Kota (2023–2027), Full Stack Developer, Software Engineer and AI/ML Engineer. 887 LeetCode problems solved, 2 internships, 7 projects shipped. Available for full-time roles with immediate joining.",
  keywords: [
    "Shruti Yadav",
    "Full Stack Developer",
    "Software Engineer",
    "AI/ML Engineer",
    "React",
    "Next.js",
    "Node.js",
    "Python",
    "IIIT Kota",
  ],
  authors: [{ name: "Shruti Yadav", url: "https://github.com/yadavshruti6" }],
  creator: "Shruti Yadav",
  openGraph: {
    type: "website",
    title: "Shruti Yadav — Full Stack Developer | Software Engineer | AI/ML Engineer",
    description:
      "B.Tech ECE, IIIT Kota (2023–2027). 887 LeetCode problems solved, 2 internships, 7 projects. Available for full-time roles — immediate joining.",
    url: "https://shruti-yadav-portfolio.vercel.app",
    siteName: "Shruti Yadav — Portfolio",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Shruti Yadav — Full Stack Developer, Software Engineer, AI/ML Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shruti Yadav — Full Stack Developer | Software Engineer | AI/ML Engineer",
    description:
      "B.Tech ECE, IIIT Kota (2023–2027). 887 LeetCode problems solved, 2 internships, 7 projects. Available for full-time roles — immediate joining.",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <body
        className={`${inter.variable} min-h-screen bg-zinc-50 font-sans text-zinc-900 antialiased transition-colors dark:bg-zinc-950 dark:text-zinc-100`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[100] focus:rounded-full focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
