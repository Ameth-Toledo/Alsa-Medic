import type { ReactNode } from "react";
import type { BadgeTone } from "./badge-tone";

export interface BadgeProps {
	tone?: BadgeTone;
	children: ReactNode;
}
