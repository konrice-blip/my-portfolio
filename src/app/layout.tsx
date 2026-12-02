import type { Metadata } from "next";
import "./globals.css";

import { Jersey_25 } from "next/font/google";

const jersey = Jersey_25({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-jersey",
});

export const metadata: Metadata = {
  title: "Raiza Jeniss S. Literatos | Front-End Developer",
  description: "Raiza Jeniss S. Literatos | Front-End Developer",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${jersey.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
