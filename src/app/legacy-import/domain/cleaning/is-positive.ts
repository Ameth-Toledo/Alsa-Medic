/** Mayor que 0 ya redondeado a la escala de la columna (0.004 en DECIMAL(12,2) sería 0 y la base lo rechazaría). */
export function isPositive(value: number | undefined | null, scale: number) {
	return typeof value === "number" && Number.isFinite(value) && Math.round(value * 10 ** scale) > 0;
}
