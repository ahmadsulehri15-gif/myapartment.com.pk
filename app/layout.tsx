import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MyApartment.com.pk | Find your place in Pakistan",
  description:
    "Explore apartment projects and discover your next home in Pakistan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
