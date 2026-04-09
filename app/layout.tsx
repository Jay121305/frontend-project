import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Interactive Wall Calendar",
  description: "A beautiful, interactive wall calendar component with date range selection, notes, and responsive design. Built with Next.js, Tailwind CSS, and Framer Motion.",
  keywords: ["calendar", "wall calendar", "date picker", "date range", "notes", "react", "nextjs"],
  authors: [{ name: "Your Name" }],
  openGraph: {
    title: "Interactive Wall Calendar",
    description: "A beautiful, interactive wall calendar with date range selection and notes",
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
      className={`${inter.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
