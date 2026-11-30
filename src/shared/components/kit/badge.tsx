import type { BadgeProps } from "./badge-props";
import { badgeTones } from "./badge-tones";

export default function Badge({ tone = "gray", children }: BadgeProps) {
	return (
		<span
			className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-medium ${badgeTones[tone]}`}
		>
			{children}
		</span>
	);
}
