import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Shweta Patil | Software Engineer — C++, Java & Python",
  description:
    "Portfolio of Shweta Patil — Software Engineer specializing in Modern C++20, Java Spring Boot Backend Systems, and Python.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-[#090812] text-slate-200 antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
