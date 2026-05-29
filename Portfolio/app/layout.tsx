import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Mohit Saini | Robotics & AI Engineer",
  description:
    "Futuristic AI and robotics portfolio for Mohit Saini, showcasing robotics, computer vision, ROS2, and intelligent systems projects.",
  keywords: [
    "Mohit Saini",
    "Robotics Engineer",
    "AI Developer",
    "ROS2",
    "Computer Vision",
    "Portfolio"
  ],
  authors: [{ name: "Mohit Saini" }],
  openGraph: {
    title: "Mohit Saini | Robotics & AI Engineer",
    description: "Robotics, AI, computer vision, and embedded systems portfolio.",
    type: "website",
    locale: "en_IN"
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohit Saini | Robotics & AI Engineer",
    description: "Futuristic portfolio for AI, robotics, and intelligent machines."
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} bg-void text-white antialiased`}>{children}</body>
    </html>
  );
}
