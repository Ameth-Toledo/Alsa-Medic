export const projectKinds = ["Productos", "Servicios"] as const;

export type ProjectKind = (typeof projectKinds)[number];
