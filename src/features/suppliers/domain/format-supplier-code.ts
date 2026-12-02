export function formatSupplierCode(number: number) {
	return `PRV-${String(number).padStart(3, "0")}`;
}
