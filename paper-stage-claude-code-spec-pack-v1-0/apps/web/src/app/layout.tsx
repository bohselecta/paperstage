import "./globals.css";

export const metadata = {
  title: "Paper Stage",
  description: "Create, organize, and share from one beautiful place.",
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
