export function getNetMargin(income: number, profit: number) {
	if (income <= 0) return 0;

	return Math.round((profit / income) * 1000) / 10;
}
