import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Klikanan Creative Catalog",
  description: "Creative catalog for digital products, classes, and events.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full scroll-smooth antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
