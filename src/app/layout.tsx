import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DION | Fine Silver Jewellery",
  description:
    "Small details. Big emotions. Discover timeless silver jewellery, meaningful gifts and everyday treasures from DION.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
