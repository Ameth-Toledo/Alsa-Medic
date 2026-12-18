import { cardStyles } from "../../../../shared/components/kit/styles";
export default function SaleNotesPanel({ notes }: { notes?: string }) {
	return (
		<section className={cardStyles.panel}>
			<p className="text-xs font-medium text-foreground">Notas</p>
			{notes ? (
				<p className="mt-2 whitespace-pre-line text-xs leading-6 text-muted-foreground">
					{notes}
				</p>
			) : (
				<p className="mt-2 text-xs italic text-muted-foreground">
					Sin notas para esta venta.
				</p>
			)}
		</section>
	);
}
