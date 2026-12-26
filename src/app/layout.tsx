import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Spatial Science Lab",
    template: "%s | Spatial Science Lab",
  },
  description:
    "Explore molecules, balance chemical reactions, translate DNA, and experiment with interactive science simulations.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
