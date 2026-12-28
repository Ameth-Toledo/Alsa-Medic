const buttonBase =
	"inline-flex min-h-9 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50";

export const buttonStyles = {
	primary: `${buttonBase} bg-[#D5FF66] text-[#0a0a0a] hover:opacity-90`,
	secondary: `${buttonBase} border border-border text-foreground hover:bg-muted`,
	danger: `${buttonBase} bg-red-700 text-white hover:bg-red-800`,
};

/** Cabecera, pie y capa de fondo comunes de los diálogos (Modal y Drawer). */
export const dialogStyles = {
	header: "flex shrink-0 items-start justify-between gap-4 border-b border-border p-5",
	title: "text-sm font-semibold text-foreground",
	subtitle: "mt-1 break-words text-xs text-muted-foreground",
	footer: "flex shrink-0 flex-wrap justify-end gap-2 border-t border-border px-5 py-4",
	backdrop: "bg-black/50",
	surface: "bg-background shadow-xl",
};

/** Campos de formulario: un solo alto, borde, foco y mensaje de error. */
export const fieldStyles = {
	control:
		"h-9 w-full rounded-lg border border-border bg-background px-3 text-xs text-foreground outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground aria-[invalid=true]:border-red-500 aria-[invalid=true]:ring-1 aria-[invalid=true]:ring-red-500",
	/** Cuadro de texto de varias líneas: crece con el contenido y no se redimensiona a mano. */
	area: "h-auto! resize-none py-2",
	label: "text-xs text-muted-foreground",
	error: "mt-1 text-xs text-red-600 dark:text-red-400",
};

export const iconButtonStyles =
	"relative z-10 inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring";

export const linkStyles =
	"rounded text-xs font-medium text-[#1f63b5] outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring dark:text-[#6aa6ea]";

/** Contenedores: panel con relleno, panel sin relleno (tablas), grupo suave, recuadro y nota. */
export const cardStyles = {
	panel: "rounded-xl border border-border bg-background p-5",
	/** Panel sin relleno: la tabla o el encabezado propio llegan hasta el borde. */
	panelFlush: "overflow-hidden rounded-xl border border-border bg-background",
	/** Agrupa campos de una misma sección (Configuración, cambio de contraseña). */
	group: "rounded-xl border border-border bg-muted/40 p-4",
	/** Recuadro pequeño dentro de otro panel: una línea de concepto, un abono, una cifra. */
	inset: "rounded-lg border border-border p-3",
	/** Aviso informativo dentro de un formulario o panel. */
	note: "rounded-lg border border-border bg-muted/40 p-3 text-xs text-muted-foreground",
};

export const toneStyles = {
	neutral: "text-foreground",
	muted: "text-muted-foreground",
	positive: "text-emerald-700 dark:text-emerald-400",
	negative: "text-red-600 dark:text-red-400",
	/** Egresos. */
	expense: "text-[#EB6834]",
};

export const tableStyles = {
	/** Contenedor con scroll horizontal; en teclado se puede enfocar y desplazar. */
	scroll:
		"overflow-x-auto rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring",
	table: "w-full text-left text-xs",
	head: "bg-muted/60 text-muted-foreground",
	/** Encabezado fijo al desplazar tablas largas. */
	headSticky: "sticky top-0 z-10 bg-muted text-muted-foreground",
	headRow: "border-b border-border",
	th: "whitespace-nowrap px-3 py-2.5 text-xs font-semibold uppercase tracking-wide",
	row: "border-b border-border last:border-0",
	/** Fila completa navegable: el enlace principal se estira sobre ella. */
	clickableRow:
		"relative transform-gpu cursor-pointer border-b border-border transition-colors last:border-0 hover:bg-muted/60",
	stretchedLink:
		"rounded font-semibold text-foreground outline-none after:absolute after:inset-0 focus-visible:ring-2 focus-visible:ring-ring",
	td: "whitespace-nowrap px-3 py-3 align-middle",
	/** Celda de texto largo: permite saltos de línea. */
	tdWrap: "px-3 py-3 align-middle",
	amount: "text-right tabular-nums",
	/** Etiqueta pequeña dentro de una celda (tipo, proyecto, categoría). */
	chip: "inline-flex rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground",
};
