const buttonBase =
	"inline-flex min-h-9 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50";

export const buttonStyles = {
	primary: `${buttonBase} bg-[#D5FF66] text-[#0a0a0a] hover:opacity-90`,
	secondary: `${buttonBase} border border-border text-foreground hover:bg-muted`,
	danger: `${buttonBase} bg-red-700 text-white hover:bg-red-800`,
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
	table: "w-full text-left text-xs",
	head: "text-muted-foreground",
	headRow: "border-b border-border",
	th: "whitespace-nowrap px-3 py-2.5 font-medium",
	row: "border-b border-border last:border-0",
	/** Fila completa navegable: el enlace principal se estira sobre ella. */
	clickableRow:
		"relative transform-gpu border-b border-border transition-colors last:border-0 hover:bg-muted",
	stretchedLink:
		"rounded font-semibold text-foreground outline-none after:absolute after:inset-0 focus-visible:ring-2 focus-visible:ring-ring",
	td: "whitespace-nowrap px-3 py-2.5 align-middle",
	amount: "text-right tabular-nums",
};
