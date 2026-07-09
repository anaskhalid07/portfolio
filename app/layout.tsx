import type { Metadata } from "next";
import "./globals.css";
import AmbientBackground from "@/components/AmbientBackground";
import Navbar from "@/components/Navbar";
import ThemeProvider from "@/components/ThemeProvider";
import PageTransition from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Anas Khalid — Backend & Full-Stack Engineer",
  description:
    "Computer Science undergraduate building full-stack MERN applications and database systems focused on performance and scalability.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-body antialiased">
        <ThemeProvider>
          <AmbientBackground />
          <Navbar />
          <main>
            <PageTransition>{children}</PageTransition>
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
