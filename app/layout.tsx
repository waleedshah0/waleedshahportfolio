import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Waleed Shah | Computer Vision Engineer",
  description: "Portfolio of Waleed Shah, a computer vision engineer building real-time visual perception systems, AI products, and production vision pipelines.",
  openGraph: { title: "Waleed Shah | Computer Vision Engineer", description: "From pixels to practical intelligence.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
