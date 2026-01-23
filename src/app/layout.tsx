import type { Metadata } from "next";
import { Quicksand } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Background } from "@/components/layout/background";
import { Header } from "@/components/layout/header";

const quicksand = Quicksand({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "WeDoLight",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={cn(
          quicksand.className,
          "antialiased bg-black text-white overflow-hidden",
        )}
      >
        <Background>
          <Header />
          <main className="flex-1">{children}</main>
        </Background>
      </body>
    </html>
  );
}
