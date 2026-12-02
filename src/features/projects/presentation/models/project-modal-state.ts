import type { Project } from "../../domain/models/project";

/** `null` cerrada; sin `project` es un alta. */
export type ProjectModalState = { project?: Project } | null;
