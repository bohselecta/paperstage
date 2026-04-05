import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Paper Stage",
    template: "%s — Paper Stage",
  },
  description: "Create, organize, and share from one beautiful place.",
  icons: {
    icon: "/paper-stage-favicon.svg",
  },
  openGraph: {
    title: "Paper Stage",
    description: "Your work deserves a better home.",
    siteName: "Paper Stage",
    type: "website",
  },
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
