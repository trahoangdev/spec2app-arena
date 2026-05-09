import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Spec2App Arena",
  description: "From vague idea to tested MVP.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
