import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/nav";

export const metadata: Metadata = {
  title: "AI Cooking Assistant",
  description: "Guided cooking sessions with accessibility-first instructions.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main className="mx-auto max-w-5xl space-y-4 p-4">{children}</main>
      </body>
    </html>
  );
}
