/** El sitio es estático: el proyecto viaja como parámetro (igual que Ventas). */
export function getProjectHref(id: string) {
	return `/proyectos/detalle?id=${encodeURIComponent(id)}`;
}
