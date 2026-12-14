import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shweta Patil | Software Engineer — C++, Java & Full-Stack",
  description:
    "Portfolio of Shweta Patil — Software Engineer specializing in Modern C++, Java Backend Systems, and Full-Stack Development.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#090812] text-slate-200 antialiased">
        {children}
      </body>
    </html>
  );
}
