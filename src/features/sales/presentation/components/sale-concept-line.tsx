import { X } from "lucide-react";
import type { SaleConceptType } from "../../domain/models/sale-concept-type";
import type { SaleConceptLineProps } from "../models/sale-concept-line-props";
import { fieldStyles } from "../../../../shared/components/kit/styles";

/** Un renglón de la venta: artículo o descripción manual, tipo, cantidad y precio. */
export default function SaleConceptLine({
	line,
	position,
	catalogItems,
	errors,
	onChange,
	onCatalogChange,
	onRemove,
}: SaleConceptLineProps) {
	return (
		<div className="rounded-lg border border-border p-3">
			<div className="grid gap-3 @2xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_auto]">
				<div className="space-y-1">
					<label
						htmlFor={`concept-catalog-${line.key}`}
						className={fieldStyles.label}
					>
						Descripción
					</label>
					<select
						id={`concept-catalog-${line.key}`}
						value={line.catalogId}
						onChange={(event) => onCatalogChange(line.key, event.target.value)}
						className={fieldStyles.control}
					>
						<option value="manual">— Manual —</option>
						{catalogItems.map((item) => (
							<option key={item.id} value={item.id}>
								{item.description}
							</option>
						))}
					</select>
					{line.catalogId === "manual" ? (
						<input
							type="text"
							value={line.description}
							onChange={(event) => onChange(line.key, { description: event.target.value })}
							placeholder="Descripción"
							aria-invalid={Boolean(errors?.description)}
							aria-label={`Descripción del concepto ${position}`}
							className={fieldStyles.control}
						/>
					) : (
						<p className={`${fieldStyles.label} leading-4`}>
							{line.description}
						</p>
					)}
					{errors?.description && <p className={fieldStyles.error}>{errors.description}</p>}
				</div>

				<div className="space-y-1">
					<label
						htmlFor={`concept-type-${line.key}`}
						className={fieldStyles.label}
					>
						Tipo
					</label>
					<select
						id={`concept-type-${line.key}`}
						value={line.type}
						onChange={(event) =>
							onChange(line.key, { type: event.target.value as SaleConceptType })
						}
						className={fieldStyles.control}
					>
						<option value="Producto">Producto</option>
						<option value="Servicio">Servicio</option>
					</select>
				</div>

				<div className="space-y-1">
					<label
						htmlFor={`concept-quantity-${line.key}`}
						className={fieldStyles.label}
					>
						Cantidad
					</label>
					<input
						id={`concept-quantity-${line.key}`}
						type="number"
						min="1"
						step="1"
						value={line.quantity}
						onChange={(event) => onChange(line.key, { quantity: event.target.value })}
						aria-invalid={Boolean(errors?.quantity)}
						className={fieldStyles.control}
					/>
					{errors?.quantity && <p className={fieldStyles.error}>{errors.quantity}</p>}
				</div>

				<div className="space-y-1">
					<label
						htmlFor={`concept-price-${line.key}`}
						className={fieldStyles.label}
					>
						Precio unit.
					</label>
					<input
						id={`concept-price-${line.key}`}
						type="number"
						min="0"
						step="0.01"
						value={line.unitPrice}
						onChange={(event) => onChange(line.key, { unitPrice: event.target.value })}
						aria-invalid={Boolean(errors?.unitPrice)}
						className={fieldStyles.control}
					/>
					{errors?.unitPrice && <p className={fieldStyles.error}>{errors.unitPrice}</p>}
				</div>

				<button
					type="button"
					onClick={() => onRemove(line.key)}
					aria-label={`Quitar concepto ${position}`}
					className="inline-flex size-9 items-end justify-center rounded-lg pb-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
				>
					<X aria-hidden="true" className="size-4" />
				</button>
			</div>
		</div>
	);
}
