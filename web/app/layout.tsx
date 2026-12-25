import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Daily Digest — a little catch-up, on your terms",
  description: "A finite, thoughtful playlist of videos from the people and topics you follow.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
