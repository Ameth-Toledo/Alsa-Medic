import type { ProjectForm } from "./project-form";

export type ProjectFormErrors = Partial<Record<keyof ProjectForm, string>>;
