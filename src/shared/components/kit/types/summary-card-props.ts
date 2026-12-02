import type { LucideIcon } from "lucide-react";
import type { Tone } from "./tone";

export interface SummaryCardProps {
	label: string;
	value: string;
	detail?: string;
	Icon: LucideIcon;
	tone?: Tone;
	emphasis?: boolean;
}
