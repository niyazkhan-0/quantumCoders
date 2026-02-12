import type { Metadata } from "next";
import "./globals.css";
import { ClerkProvider } from '@clerk/nextjs'

export const metadata: Metadata = {
  title: "LinguaCollect",
  description: "Scalable multilingual speech & text data collection platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
     <ClerkProvider>
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 antialiased">
        {children}
      </body> 
    </html>
    </ClerkProvider>
  );
}
