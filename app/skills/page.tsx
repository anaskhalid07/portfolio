import type { Metadata } from "next";
import Skills from "@/components/Skills";

export const metadata: Metadata = { title: "Skills — Anas Khalid" };

export default function SkillsPage() {
  return (
    <>
      <Skills />
    </>
  );
}
