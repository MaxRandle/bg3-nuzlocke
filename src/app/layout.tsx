import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BG3 Nuzlocke tool",
  description:
    "A tool to generate randomized Baldur's Gate 3 playthroughs with Nuzlocke rules.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={"h-svh"}>{children}</body>
    </html>
  );
}
