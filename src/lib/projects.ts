import fs from "node:fs";
import path from "node:path";
import type { Project } from "@/types";

/**
 * Reads the projects JSON data from the public directory.
 * Intended for use in Server Components and `generateStaticParams`.
 *
 * @returns Array of Project objects
 */
export function getAllProjects(): Project[] {
  const filePath = path.join(process.cwd(), "public", "projects.json");
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as Project[];
}

/**
 * Finds a single project by its ID.
 *
 * @param id - The project identifier
 * @returns The matching Project or undefined
 */
export function getProjectById(id: string): Project | undefined {
  const projects = getAllProjects();
  return projects.find((p) => p.id === id);
}
