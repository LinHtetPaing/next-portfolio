import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lin Htet Paing | Terminal Portfolio",
  description: "Interactive terminal portfolio of Lin Htet Paing, Full Stack Web Developer.",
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
