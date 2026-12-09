import { calculateCredit } from "../../../../features/credits/domain/calculate-credit";
import type { CleaningContext } from "../models/cleaning-context";
import type { LegacyCredit } from "../models/legacy-credit";
import { isPositive } from "./is-positive";
import { isValidDate } from "./is-valid-date";
import { tidyText } from "./tidy-text";

export function cleanLegacyCredits(credits: LegacyCredit[], context: CleaningContext): LegacyCredit[] {
	return credits.flatMap((credit) => {
		if (!isPositive(credit.monto, 4) || !isValidDate(credit.fechaInicio)) {
			context.warn(`Crédito ${credit.folio}: monto o fecha de inicio inválidos; se omitió.`);
			return [];
		}

		const plazo = Number.isInteger(credit.plazo) && credit.plazo > 0 ? credit.plazo : 1;
		if (plazo !== credit.plazo) {
			context.warn(`Crédito ${credit.folio}: el plazo era inválido; se usó 1 mes.`);
			context.fixed("Plazos de crédito inválidos corregidos");
		}

		// Un crédito "por tasa" guardaba el total en 0: se calcula para que la cuota no salga en 0.
		let totalPagar = credit.totalPagar ?? 0;
		if (!(totalPagar > 0)) {
			totalPagar = calculateCredit(credit.monto, "rate", credit.tasa ?? 0, 0, plazo).totalToPay;
			context.fixed("Totales a pagar de créditos calculados (venían en 0)");
		}

		return [{
			...credit,
			acreedor: tidyText(credit.acreedor, context, { max: 200 }) ?? "Sin nombre",
			mode: credit.mode?.trim().toLowerCase(),
			plazo,
			totalPagar,
			note: tidyText(credit.note, context, { multiline: true }),
			pagos: (credit.pagos ?? []).flatMap((payment) => {
				if (!isPositive(payment.amount, 4) || !isValidDate(payment.date)) {
					context.warn(`Crédito ${credit.folio}: se quitó un pago con monto o fecha inválidos.`);
					context.fixed("Pagos de crédito con monto o fecha inválidos quitados");
					return [];
				}
				return [{ ...payment, note: tidyText(payment.note, context, { max: 500 }) }];
			}),
		}];
	});
}
