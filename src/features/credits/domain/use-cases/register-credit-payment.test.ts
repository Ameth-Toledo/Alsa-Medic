import { describe, expect, it } from "vitest";
import { getCreditFigures } from "../get-credit-figures";
import type { Credit } from "../models/credit";
import type { CreditForm } from "../models/credit-form";
import type { CreditMovement } from "../models/credit-movement";
import type { CreditPaymentForm } from "../models/credit-payment-form";
import type { CreditRepository } from "../repositories/credit-repository";
import type { CreditMovementRepository } from "../repositories/credit-movement-repository";
import { CreateCreditUseCase } from "./create-credit";
import { RegisterCreditPaymentUseCase } from "./register-credit-payment";

const creditForm: CreditForm = {
	creditor: "Banco",
	calculationMethod: "rate",
	amount: "1000",
	annualRate: "12",
	fixedTotal: "",
	termMonths: "12",
	date: "2026-01-10",
	notes: "",
};

const paymentForm: CreditPaymentForm = {
	amount: "88.85",
	date: "2026-02-10",
	method: "Transferencia",
	note: "Cuota 1",
};

function createRepositories() {
	const credits: Credit[] = [];
	const movements: CreditMovement[] = [];
	const creditRepository: CreditRepository = {
		getCredits: () => [...credits],
		saveCredit: (credit) => {
			const index = credits.findIndex((item) => item.id === credit.id);
			if (index >= 0) credits[index] = credit;
			else credits.push(credit);
		},
		deleteCredit: () => {},
	};
	const movementRepository: CreditMovementRepository = {
		getMovements: () => [...movements],
		saveMovement: (movement) => movements.push(movement),
		deleteMovementsForCredit: () => {},
	};

	return { credits, movements, creditRepository, movementRepository };
}

describe("registrar pago de crédito", () => {
	it("divide capital e interés, reduce el saldo y crea el egreso", () => {
		const { credits, movements, creditRepository, movementRepository } =
			createRepositories();
		const credit = new CreateCreditUseCase(
			creditRepository,
			movementRepository,
		).execute(creditForm);
		const updated = new RegisterCreditPaymentUseCase(
			creditRepository,
			movementRepository,
		).execute(credit.id, paymentForm);

		expect(updated.payments[0]).toMatchObject({
			amount: 88.85,
			principal: 78.85,
			interest: 10,
			method: "Transferencia",
		});
		expect(getCreditFigures(updated)).toMatchObject({
			paid: 88.85,
			principalPaid: 78.85,
			interestPaid: 10,
			balance: 921.15,
			isSettled: false,
		});
		expect(credits[0].payments).toHaveLength(1);
		expect(movements[1]).toMatchObject({
			type: "Egreso",
			category: "Pago de crédito",
			amount: 88.85,
			creditId: credit.id,
		});
	});

	it("reparte un abono grande entre varias cuotas de la amortización", () => {
		const { creditRepository, movementRepository } = createRepositories();
		const credit = new CreateCreditUseCase(
			creditRepository,
			movementRepository,
		).execute({
			...creditForm,
			calculationMethod: "fixed",
			annualRate: "0",
			fixedTotal: "1200",
		});
		const useCase = new RegisterCreditPaymentUseCase(
			creditRepository,
			movementRepository,
		);
		useCase.execute(credit.id, { ...paymentForm, amount: "100" });
		const updated = useCase.execute(credit.id, {
			...paymentForm,
			amount: "900",
		});
		const payment = updated.payments[1];

		expect(payment.principal + payment.interest).toBe(900);
		expect(payment.interest).toBeGreaterThan(100);
		expect(payment.principal).toBeGreaterThan(700);
		expect(getCreditFigures(updated).balance).toBe(166.7);
	});

	it("liquida el crédito al pagar el saldo pendiente", () => {
		const { creditRepository, movementRepository } = createRepositories();
		const credit = new CreateCreditUseCase(
			creditRepository,
			movementRepository,
		).execute(creditForm);
		const useCase = new RegisterCreditPaymentUseCase(
			creditRepository,
			movementRepository,
		);
		const first = useCase.execute(credit.id, paymentForm);
		const balance = getCreditFigures(first).balance;
		const settled = useCase.execute(credit.id, {
			...paymentForm,
			amount: balance.toFixed(2),
		});

		expect(getCreditFigures(settled)).toMatchObject({
			balance: 0,
			isSettled: true,
		});
	});

	it("rechaza pagos mayores al saldo o sobre créditos liquidados", () => {
		const { creditRepository, movementRepository } = createRepositories();
		const credit = new CreateCreditUseCase(
			creditRepository,
			movementRepository,
		).execute(creditForm);
		const useCase = new RegisterCreditPaymentUseCase(
			creditRepository,
			movementRepository,
		);

		expect(() =>
			useCase.execute(credit.id, { ...paymentForm, amount: "1000.01" }),
		).toThrow("El pago no puede ser mayor al saldo pendiente.");

		const first = useCase.execute(credit.id, paymentForm);
		const balance = getCreditFigures(first).balance;
		const settled = useCase.execute(credit.id, {
			...paymentForm,
			amount: balance.toFixed(2),
		});

		expect(() => useCase.execute(settled.id, paymentForm)).toThrow(
			"Este crédito ya está liquidado.",
		);
	});
});
