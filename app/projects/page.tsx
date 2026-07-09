import type { Metadata } from "next";
import Projects from "@/components/Projects";

export const metadata: Metadata = { title: "Projects — Anas Khalid" };

export default function ProjectsPage() {
  return (
    <>
      <Projects />
    </>
  );
}
