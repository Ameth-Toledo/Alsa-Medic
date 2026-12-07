import { describe, expect, it } from "vitest";
import type { CreditForm } from "../models/credit-form";
import type { CreditPaymentForm } from "../models/credit-payment-form";
import { CreateCreditUseCase } from "./create-credit";
import { DeleteCreditUseCase } from "./delete-credit";
import { baseCredit, createFakeCreditRepository } from "./fake-credit-repository";
import { GetCreditsOverviewUseCase } from "./get-credits-overview";
import { RegisterCreditPaymentUseCase } from "./register-credit-payment";

const creditForm: CreditForm = {
	creditor: " Banco ",
	calculationMethod: "rate",
	amount: "1000",
	annualRate: "12",
	fixedTotal: "",
	termMonths: "12",
	date: "2026-01-10",
	notes: "",
};

const paymentForm: CreditPaymentForm = { amount: "88.85", date: "2026-02-10", method: "Transferencia", note: " Cuota 1 " };

describe("créditos", () => {
	it("crea mandando solo lo que captura el usuario: la API calcula cuota y tabla", async () => {
		const { repository, created } = createFakeCreditRepository();

		await new CreateCreditUseCase(repository).execute(creditForm);

		expect(created).toEqual([
			{
				creditor: "Banco",
				calculationMethod: "rate",
				amount: 1000,
				annualRate: 12,
				fixedTotal: undefined,
				termMonths: 12,
				date: "2026-01-10",
				notes: undefined,
			},
		]);
	});

	it("con total pactado manda el total y no la tasa", async () => {
		const { repository, created } = createFakeCreditRepository();

		await new CreateCreditUseCase(repository).execute({ ...creditForm, calculationMethod: "fixed", fixedTotal: "1200", annualRate: "" });

		expect(created[0]).toMatchObject({ calculationMethod: "fixed", fixedTotal: 1200, annualRate: undefined });
	});

	it("rechaza un formulario inválido sin llamar a la API", async () => {
		const { repository, created } = createFakeCreditRepository();

		await expect(new CreateCreditUseCase(repository).execute({ ...creditForm, creditor: "" })).rejects.toThrow();
		expect(created).toHaveLength(0);
	});

	it("registra el pago contra el crédito vigente", async () => {
		const { repository, payments } = createFakeCreditRepository([baseCredit]);

		await new RegisterCreditPaymentUseCase(repository).execute("cr-1", paymentForm);

		expect(payments).toEqual([
			{ creditId: "cr-1", input: { amount: 88.85, date: "2026-02-10", method: "Transferencia", note: "Cuota 1" } },
		]);
	});

	it("no registra pagos de un crédito inexistente ni mayores al saldo", async () => {
		const { repository, payments } = createFakeCreditRepository([baseCredit]);
		const useCase = new RegisterCreditPaymentUseCase(repository);

		await expect(useCase.execute("nada", paymentForm)).rejects.toThrow("No se encontró el crédito.");
		await expect(useCase.execute("cr-1", { ...paymentForm, amount: "999999" })).rejects.toThrow();
		expect(payments).toHaveLength(0);
	});

	it("el resumen calcula cifras con los pagos de cada crédito, del más nuevo al más antiguo", async () => {
		const { repository } = createFakeCreditRepository([
			{ ...baseCredit, payments: [{ id: "p", date: "2026-02-10", amount: 88.85, principal: 78.85, interest: 10, method: "Efectivo" }] },
			{ ...baseCredit, id: "cr-2", number: 2, folio: "CRED-002" },
		]);

		const overview = await new GetCreditsOverviewUseCase(repository).execute();

		expect(overview.credits.map((credit) => credit.id)).toEqual(["cr-2", "cr-1"]);
		expect(overview.figures["cr-1"].paid).toBe(88.85);
		expect(overview.summary.total).toBe(2);
	});

	it("elimina por id", async () => {
		const { repository, deleted } = createFakeCreditRepository([baseCredit]);

		await new DeleteCreditUseCase(repository).execute("cr-1");

		expect(deleted).toEqual(["cr-1"]);
	});
});
