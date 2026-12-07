import type { Project } from "./project";

/** Datos de un proyecto sin lo que asigna el servidor (id, número, fecha de alta). */
export type ProjectInput = Omit<Project, "id" | "number" | "createdAt" | "client">;
