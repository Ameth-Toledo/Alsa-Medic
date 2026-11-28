import type { ReactNode } from "react";

export function Section({
	title,
	actions,
	children,
}: {
	title: string;
	actions?: ReactNode;
	children: ReactNode;
}) {
	return (
		<section className="overflow-hidden rounded-xl border border-border bg-background">
			<div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-4">
				<h2 className="text-sm font-semibold text-foreground">{title}</h2>
				{actions && <div className="flex flex-wrap gap-2">{actions}</div>}
			</div>
			{children}
		</section>
	);
}

export function SidePanel({
	title,
	children,
}: {
	title: string;
	children: ReactNode;
}) {
	return (
		<section className="space-y-3 rounded-xl border border-border bg-background p-5">
			<h2 className="text-sm font-semibold text-foreground">{title}</h2>
			{children}
		</section>
	);
}

export function KeyValueList({
	items,
}: {
	items: { label: string; value: string }[];
}) {
	return (
		<dl className="text-xs">
			{items.map((item) => (
				<div
					key={item.label}
					className="flex justify-between gap-3 border-b border-border py-2 last:border-0"
				>
					<dt className="text-muted-foreground">{item.label}</dt>
					<dd className="min-w-0 break-words text-right font-medium text-foreground">
						{item.value}
					</dd>
				</div>
			))}
		</dl>
	);
}

/** Contenido principal y panel lateral; se apilan en pantallas angostas. */
export function DetailLayout({
	children,
	aside,
}: {
	children: ReactNode;
	aside: ReactNode;
}) {
	return (
		<div className="flex flex-wrap items-start gap-6">
			<div className="min-w-0 flex-[999_1_32rem] space-y-6">{children}</div>
			<aside className="min-w-0 flex-[1_1_16rem] space-y-4">{aside}</aside>
		</div>
	);
}
