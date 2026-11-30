"use client";

import {
	ArrowLeftRight,
	Folder,
	Landmark,
	Plus,
	Search,
	Truck,
} from "lucide-react";
import { openAssistant } from "../assistant-events";

const shortcuts = [
	{ href: "/proyectos", label: "Proyectos", Icon: Folder },
	{ href: "/proveedores", label: "Proveedores", Icon: Truck },
	{ href: "/bancos", label: "Bancos", Icon: Landmark },
	{ href: "/ingresos-egresos", label: "Ingresos y Egresos", Icon: ArrowLeftRight },
];

export default function CommandDock() {
	return (
		<div className="flex flex-wrap items-center gap-2 rounded-xl border border-border p-2.5">
			<button
				type="button"
				onClick={openAssistant}
				className="flex h-10 min-w-0 flex-[1_1_14rem] items-center gap-3 rounded-lg border border-border px-4 text-left text-xs text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
			>
				<Search aria-hidden="true" className="size-4 shrink-0" />
				<span className="truncate">Pregunta a la IA sobre tus datos…</span>
				<kbd className="ml-auto hidden rounded-md border border-border px-2 py-0.5 font-mono text-[10px] sm:block">
					⌘ K
				</kbd>
			</button>
			{shortcuts.map(({ href, label, Icon }) => (
				<a
					key={href}
					href={href}
					aria-label={label}
					title={label}
					className="grid size-10 shrink-0 place-items-center rounded-lg border border-border text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
				>
					<Icon aria-hidden="true" className="size-4" />
				</a>
			))}
			<a
				href="/ventas"
				className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#D5FF66] px-4 text-xs font-medium text-[#0a0a0a]"
			>
				<Plus aria-hidden="true" className="size-4" />
				Ir a Ventas
			</a>
		</div>
	);
}
