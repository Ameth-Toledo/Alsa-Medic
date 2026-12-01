import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export interface EmptyStateProps {
	Icon: LucideIcon;
	message: string;
	actions?: ReactNode;
}
