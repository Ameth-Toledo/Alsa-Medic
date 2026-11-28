import { buttonStyles } from "./styles";

interface PaginationProps {
	page: number;
	pageSize: number;
	total: number;
	onChange: (page: number) => void;
}

export default function Pagination({
	page,
	pageSize,
	total,
	onChange,
}: PaginationProps) {
	const pages = Math.ceil(total / pageSize);
	if (pages <= 1) return null;

	return (
		<nav
			aria-label="Paginación"
			className="flex flex-wrap items-center justify-between gap-3 border-t border-border p-3 text-xs text-muted-foreground"
		>
			<span aria-live="polite">
				Mostrando {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, total)}{" "}
				de {total}
			</span>
			<div className="flex items-center gap-2">
				<button
					type="button"
					disabled={page <= 1}
					onClick={() => onChange(page - 1)}
					className={buttonStyles.secondary}
				>
					← Anterior
				</button>
				<span>
					Página {page} de {pages}
				</span>
				<button
					type="button"
					disabled={page >= pages}
					onClick={() => onChange(page + 1)}
					className={buttonStyles.secondary}
				>
					Siguiente →
				</button>
			</div>
		</nav>
	);
}
