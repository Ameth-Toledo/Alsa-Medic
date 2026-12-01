import type { ReactNode } from "react";

export interface ViewHeaderProps {
	title: string;
	subtitle: string;
	actions?: ReactNode;
	children?: ReactNode;
}
