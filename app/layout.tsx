import type { Metadata } from "next";
import "@fontsource/familjen-grotesk/400.css";
import "@fontsource/familjen-grotesk/600.css";
import "@fontsource/source-serif-4/600.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Firm",
  description: "The quote total a client accepted, kept after the draft moves.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
