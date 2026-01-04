import type { Metadata } from "next";
import "./globals.css";
import Background from "@/components/background/background";
import Header from "@/components/header/header";
import Footer from "@/components/footer/footer";

export const metadata: Metadata = {
  title: "Devendra Dhaked | Portfolio",
  description: "Portfolio of Devendra Dhaked - Full Stack Developer, Tech Enthusiast, and Open Source Contributor.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body >
        <Background />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
