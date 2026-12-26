import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Spatial Science Lab",
    template: "%s | Spatial Science Lab",
  },
  description:
    "Explore Biology, Chemistry, Physics, Mathematics and Artificial Intelligence through structured lessons, interactive simulations, molecules, cells, chemical reactions, DNA translation and the science tutor.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
