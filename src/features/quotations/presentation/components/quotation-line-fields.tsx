import { X } from "lucide-react";
import { iconButtonStyles } from "../../../../shared/components/kit/styles";
import type { QuotationLineFieldsProps } from "../models/quotation-line-fields-props";
import { quotationErrorClass, quotationInputClass } from "../models/quotation-form-styles";

/** Un producto a cotizar: del inventario o escrito a mano, con cantidad y precio. */
export default function QuotationLineFields({
	line,
	position,
	products,
	errors,
	canRemove,
	onChange,
	onProductChange,
	onRemove,
}: QuotationLineFieldsProps) {
	const id = (field: string) => `quotation-line-${field}-${line.key}`;

	return (
		<div className="rounded-lg border border-border p-3">
			<div className="grid gap-3 @lg:grid-cols-[minmax(0,1fr)_5.5rem_7rem_auto]">
				<div className="min-w-0 space-y-1.5 @lg:col-span-1">
					<label htmlFor={id("product")} className="text-[11px] text-muted-foreground">
						Descripción del producto
					</label>
					<select
						id={id("product")}
						value={line.productId}
						onChange={(event) => onProductChange(line.key, event.target.value)}
						className={quotationInputClass}
					>
						<option value="manual">— Manual —</option>
						{products.map((product) => (
							<option key={product.id} value={product.id}>
								{product.name}
							</option>
						))}
					</select>
					<input
						type="text"
						value={line.description}
						onChange={(event) => onChange(line.key, { description: event.target.value })}
						placeholder="Producto del inventario o escribe uno nuevo"
						aria-label={`Descripción del producto ${position}`}
						aria-invalid={Boolean(errors?.description)}
						className={quotationInputClass}
					/>
					{errors?.description && (
						<p role="alert" className={quotationErrorClass}>{errors.description}</p>
					)}
				</div>

				<div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] gap-3 @lg:contents">
					<div className="min-w-0 space-y-1.5">
						<label htmlFor={id("quantity")} className="text-[11px] text-muted-foreground">
							Cantidad
						</label>
						<input
							id={id("quantity")}
							type="number"
							inputMode="decimal"
							min="0"
							step="any"
							value={line.quantity}
							onChange={(event) => onChange(line.key, { quantity: event.target.value })}
							aria-invalid={Boolean(errors?.quantity)}
							className={`${quotationInputClass} text-right tabular-nums`}
						/>
						{errors?.quantity && (
							<p role="alert" className={quotationErrorClass}>{errors.quantity}</p>
						)}
					</div>

					<div className="min-w-0 space-y-1.5">
						<label htmlFor={id("price")} className="text-[11px] text-muted-foreground">
							Precio unit.
						</label>
						<input
							id={id("price")}
							type="number"
							inputMode="decimal"
							min="0"
							step="0.01"
							value={line.unitPrice}
							onChange={(event) => onChange(line.key, { unitPrice: event.target.value })}
							aria-invalid={Boolean(errors?.unitPrice)}
							className={`${quotationInputClass} text-right tabular-nums`}
						/>
						{errors?.unitPrice && (
							<p role="alert" className={quotationErrorClass}>{errors.unitPrice}</p>
						)}
					</div>

					<div className="flex items-start pt-[1.4rem]">
						<button
							type="button"
							onClick={() => onRemove(line.key)}
							disabled={!canRemove}
							aria-label={`Quitar producto ${position}`}
							title={canRemove ? "Quitar" : "Debe quedar al menos un producto"}
							className={`${iconButtonStyles} size-9 disabled:pointer-events-none disabled:opacity-40`}
						>
							<X aria-hidden="true" className="size-4" />
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}
