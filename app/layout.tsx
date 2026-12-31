
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nishu Singh | Software Engineer & AI Developer",
  description:
    "Portfolio of Nishu Singh — Software Engineer interested in Full Stack Development, AI, Generative AI and Digitalization.",
  keywords: [
    "Nishu Singh",
    "Software Engineer",
    "AI Engineer",
    "Full Stack Developer",
    "Generative AI",
    "React",
    "Python",
    "Java",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
  