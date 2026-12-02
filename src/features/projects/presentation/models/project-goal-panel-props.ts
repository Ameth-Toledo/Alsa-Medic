export interface ProjectGoalPanelProps {
	incomeGoal: number;
	collected: number;
	/** Porcentaje de avance; `null` si el proyecto no tiene meta. */
	progress: number | null;
	onAddGoal: () => void;
}
