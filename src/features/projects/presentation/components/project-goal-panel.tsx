import { formatAmount } from "../../../../core/lib/format-amount";
import { SidePanel } from "../../../../shared/components/kit/detail";
import { linkStyles } from "../../../../shared/components/kit/styles";
import type { ProjectGoalPanelProps } from "../models/project-goal-panel-props";

export default function ProjectGoalPanel({
	incomeGoal,
	collected,
	progress,
	onAddGoal,
}: ProjectGoalPanelProps) {
	return (
		<SidePanel title="Meta de ingresos">
			{progress === null ? (
				<>
					<p className="text-xs text-muted-foreground">Sin meta definida.</p>
					<button type="button" onClick={onAddGoal} className={linkStyles}>
						Agregar meta
					</button>
				</>
			) : (
				<>
					<p className="text-xl font-semibold text-foreground">{formatAmount(incomeGoal)}</p>
					<div
						role="progressbar"
						aria-label="Avance de la meta"
						aria-valuemin={0}
						aria-valuemax={100}
						aria-valuenow={Math.min(100, Math.round(progress))}
						className="h-2 overflow-hidden rounded-full bg-muted"
					>
						<div
							className="h-full bg-[#D5FF66]"
							style={{ width: `${Math.min(100, progress)}%` }}
						/>
					</div>
					<p className="text-xs text-muted-foreground">
						{progress.toLocaleString("es-MX", { maximumFractionDigits: 1 })} % ·{" "}
						{formatAmount(collected)} cobrados
					</p>
				</>
			)}
		</SidePanel>
	);
}
