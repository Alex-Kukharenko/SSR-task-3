import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Next Users App",
  description: "Server Component demo with CSS Modules",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
