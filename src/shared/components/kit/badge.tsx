import type { ReactNode } from "react";

const badgeTones = {
	gray: "bg-muted text-muted-foreground",
	blue: "bg-[#2A78D6]/10 text-[#1f63b5] dark:text-[#6aa6ea]",
	green: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
	red: "bg-red-500/10 text-red-700 dark:text-red-400",
	amber: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
	cyan: "bg-cyan-500/10 text-cyan-800 dark:text-cyan-300",
};

export type BadgeTone = keyof typeof badgeTones;

export default function Badge({
	tone = "gray",
	children,
}: {
	tone?: BadgeTone;
	children: ReactNode;
}) {
	return (
		<span
			className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-medium ${badgeTones[tone]}`}
		>
			{children}
		</span>
	);
}
