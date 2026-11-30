import type { Metadata } from "next";
import { AllProjects } from "@/components/AllProjects";
import { PROFILE } from "@/lib/data";

export const metadata: Metadata = {
  title: `All projects — ${PROFILE.name}`,
  description: `Every project by ${PROFILE.name}, ${PROFILE.role}.`,
};

export default function ProjectsPage() {
  return <AllProjects />;
}