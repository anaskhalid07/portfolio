import type { Metadata } from "next";
import About from "@/components/About";

export const metadata: Metadata = { title: "About — Anas Khalid" };

export default function AboutPage() {
  return (
    <>
      <About />
    </>
  );
}
