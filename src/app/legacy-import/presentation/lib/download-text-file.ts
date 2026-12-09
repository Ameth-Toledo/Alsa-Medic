export function downloadTextFile(name: string, text: string, type = "application/json") {
	const blob = new Blob([text], { type: `${type};charset=utf-8` });
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");

	link.href = url;
	link.download = name;
	document.body.appendChild(link);
	link.click();
	link.remove();
	// Safari y Firefox pueden cortar la descarga si la URL se revoca en el mismo instante.
	window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
