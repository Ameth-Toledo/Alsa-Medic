export function formatProjectCode(number: number) {
	return `PRY-${String(number).padStart(3, "0")}`;
}
