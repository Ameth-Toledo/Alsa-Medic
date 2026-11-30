export interface DownloadButtonProps {
	label?: string;
	doneLabel?: string;
	/** Nombre accesible, por ejemplo "Descargar movimientos en CSV". */
	description: string;
	disabled?: boolean;
	/** Genera y entrega el archivo. */
	onDownload: () => void;
}
