const buttonBase =
	"inline-flex min-h-9 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50";

export const buttonStyles = {
	primary: `${buttonBase} bg-[#D5FF66] text-[#0a0a0a] hover:opacity-90`,
	secondary: `${buttonBase} border border-border text-foreground hover:bg-muted`,
	danger: `${buttonBase} bg-red-700 text-white hover:bg-red-800`,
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
