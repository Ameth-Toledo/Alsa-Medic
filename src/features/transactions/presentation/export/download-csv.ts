export function downloadCsv(fileName: string, content: string) {
	const url = URL.createObjectURL(
		new Blob([content], { type: "text/csv;charset=utf-8" }),
	);
	const link = document.createElement("a");
	link.href = url;
	link.download = fileName;
	document.body.append(link);
	link.click();
	link.remove();
	// Se libera en el siguiente ciclo: hacerlo de inmediato cancela la descarga en algunos navegadores.
	window.setTimeout(() => URL.revokeObjectURL(url), 0);
}
