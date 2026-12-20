import type { Metadata } from "next";
import { DM_Mono } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from '@clerk/nextjs'
import Provider from "./provider";
import { Toaster } from "@/components/ui/sonner";

const website_font=DM_Mono({
  weight:["500"]
})

export const metadata: Metadata = {
  title: "Raster AI",
  description: "Generate High Quality Low-Fiedility Wireframes Easily",
  icons: {
    icon: [
      {url: "/logo.ico",sizes:"32x32"},
      {url: "/logo.ico",sizes:"64x64"}],
    shortcut: "/logo.ico",
    apple: "/logo.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
    <html lang="en">
      <body
        className={website_font.className}
      >
        <Provider>
        {children}
        </Provider>
        <Toaster position="top-center" richColors/>
      </body>
    </html>
    </ClerkProvider>
  );
}
