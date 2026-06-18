import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://uzairpackersandmovers.info"),
  title: "Uzair Packers & Movers | Bahawalpur, Pakistan",
  description:
    "Professional packing and moving services from Bahawalpur to anywhere in Pakistan. House shifting, office shifting, vehicle transport and more. Call 0312-6222126.",
  keywords: [
    "packers and movers Bahawalpur",
    "house shifting Bahawalpur",
    "office shifting Pakistan",
    "movers Bahawalpur",
    "furniture moving Pakistan",
    "vehicle transport Pakistan",
    "Uzair Packers Movers",
  ],
  alternates: {
    canonical: "https://uzairpackersandmovers.info",
  },
  openGraph: {
    title: "Uzair Packers & Movers | Bahawalpur",
    description:
      "Professional packing and moving services from Bahawalpur to anywhere in Pakistan.",
    url: "https://uzairpackersandmovers.info",
    siteName: "Uzair Packers & Movers",
    locale: "en_PK",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};