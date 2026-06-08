import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Uzair Packers & Movers | Bahawalpur",
  description: "Professional packing and moving services from Bahawalpur to anywhere in Pakistan. House, office, vehicle shifting and more.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
