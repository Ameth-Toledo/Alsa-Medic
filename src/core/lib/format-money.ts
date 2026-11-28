export function roundMoney(value: number) {
	return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function formatMoney(value: number) {
	let amount = roundMoney(value);
	if (Math.abs(amount) < 0.005) amount = 0;

	const digits = Math.abs(amount).toLocaleString("es-MX", {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2,
	});

	return `${amount < 0 ? "−" : ""}$${digits}`;
}

export function formatSignedMoney(value: number) {
	return `${roundMoney(value) > 0 ? "+" : ""}${formatMoney(value)}`;
}
