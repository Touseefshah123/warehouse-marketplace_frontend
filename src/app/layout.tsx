// src/app/layout.tsx
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SuperProvider from "@/providers";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata = {
  title: "Flexible Logistics Exchange",
  description: "Find verified warehouse and fulfillment space on demand...",
  icons: { icon: "/common/logo.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        <SuperProvider>
          <main className="bg-background relative">{children}</main>
        </SuperProvider>
      </body>
    </html>
  );
}