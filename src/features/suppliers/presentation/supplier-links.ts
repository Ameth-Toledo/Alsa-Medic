export function getSupplierHref(id: string) {
	return `/proveedores/detalle?id=${encodeURIComponent(id)}`;
}
