/** El sitio es estático: el registro viaja como parámetro (igual que Ventas). */
export function getProjectHref(id: string) {
	return `/proyectos/detalle?id=${encodeURIComponent(id)}`;
}

export function getSupplierHref(id: string) {
	return `/proveedores/detalle?id=${encodeURIComponent(id)}`;
}

export function getQuotationHref(id: string) {
	return `/cotizaciones/detalle?id=${encodeURIComponent(id)}`;
}

export function getSaleHref(folio: string) {
	return `/ventas/detalle?folio=${encodeURIComponent(folio)}`;
}

export function getCreditHref(id: string) {
	return `/creditos/detalle?id=${encodeURIComponent(id)}`;
}

export function getClientHref(id: string) {
	return `/clientes/detalle?id=${encodeURIComponent(id)}`;
}
