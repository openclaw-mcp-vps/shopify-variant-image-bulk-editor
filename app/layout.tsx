import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shopify Variant Image Bulk Editor – Assign Images to SKUs Instantly",
  description: "Upload a CSV and images to automatically assign variant-specific images across thousands of Shopify products. Save hours of manual work."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="3f50971e-40d5-41ba-a4c3-2868e08a441a"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
