import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Weihnachts-Olympiade",
  description: "Table for documenting results of family Christmas games",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
