
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Webora Studio | Premium Web Design Agency",
  description:
    "Webora Studio creates modern, premium and responsive websites for businesses and brands.",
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
