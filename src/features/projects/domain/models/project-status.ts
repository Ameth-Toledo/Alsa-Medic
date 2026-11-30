export const projectStatuses = [
	"Activo",
	"Pausado",
	"Completado",
	"Cancelado",
] as const;

export type ProjectStatus = (typeof projectStatuses)[number];
