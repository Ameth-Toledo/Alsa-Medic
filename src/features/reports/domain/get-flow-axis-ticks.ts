export function getFlowAxisTicks(maximum: number) {
	const top = Math.max(1000, Math.ceil(maximum / 1000) * 1000);
	const middle = Math.max(1000, Math.round(top / 2 / 1000) * 1000);

	return middle >= top ? [0, top] : [0, middle, top];
}
