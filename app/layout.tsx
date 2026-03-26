import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FixHub - Expert Troubleshooting Marketplace",
  description: "Connect with real experts who solve your problems live. From car troubles to IT issues — get help from verified professionals.",
  keywords: ["troubleshooting", "expert", "repair", "help", "car", "IT", "home repair", "marketplace"],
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