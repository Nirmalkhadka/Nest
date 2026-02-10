import type { Metadata } from "next";
import { Geist, Noto_Sans_Devanagari } from "next/font/google";
import "./global.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const notoDevanagari = Noto_Sans_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Nest Nepal | Google Workspace Partner",
  description:
    "Google Cloud Partner in Nepal. Get Google Workspace at Rs. 499. Trusted by 1,000+ Nepali businesses. Free demo available.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${notoDevanagari.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
