import type { ReactNode } from "react";

interface ViewHeaderProps {
	title: string;
	subtitle: string;
	actions?: ReactNode;
	children?: ReactNode;
}

export default function ViewHeader({
	title,
	subtitle,
	actions,
	children,
}: ViewHeaderProps) {
	return (
		<div className="flex flex-wrap items-start justify-between gap-3">
			<div className="min-w-0">
				<h1 className="break-words text-lg font-semibold text-foreground">
					{title}
				</h1>
				<p className="mt-1 text-xs text-muted-foreground">{subtitle}</p>
				{children}
			</div>
			{actions && <div className="flex flex-wrap gap-2">{actions}</div>}
		</div>
	);
}
