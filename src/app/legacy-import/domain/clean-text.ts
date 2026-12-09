/** Texto sin espacios de más; vacío se vuelve `undefined`. */
export function cleanText(value: string | undefined | null) {
	const text = value?.trim();
	return text ? text : undefined;
}
