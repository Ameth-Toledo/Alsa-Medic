import { describe, expect, it } from "vitest";
import type { Credit } from "../models/credit";
import type { CreditForm } from "../models/credit-form";
import type { CreditMovement } from "../models/credit-movement";
import type { CreditPaymentForm } from "../models/credit-payment-form";
import type { CreditRepository } from "../repositories/credit-repository";
import type { CreditMovementRepository } from "../repositories/credit-movement-repository";
import { CreateCreditUseCase } from "./create-credit";
import { DeleteCreditUseCase } from "./delete-credit";
import { RegisterCreditPaymentUseCase } from "./register-credit-payment";

const form: CreditForm = {
	creditor: "Banco",
	calculationMethod: "rate",
	amount: "1000",
	annualRate: "12",
	fixedTotal: "",
	termMonths: "12",
	date: "2026-01-10",
	notes: "",
};

const payment: CreditPaymentForm = {
	amount: "88.85",
	date: "2026-02-10",
	method: "Transferencia",
	note: "",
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
		deleteCredit: (creditId) => {
			const index = credits.findIndex((item) => item.id === creditId);
			if (index >= 0) credits.splice(index, 1);
		},
	};
	const movementRepository: CreditMovementRepository = {
		getMovements: () => [...movements],
		saveMovement: (movement) => movements.push(movement),
		deleteMovementsForCredit: (creditId) => {
			for (let index = movements.length - 1; index >= 0; index -= 1) {
				if (movements[index].creditId === creditId) movements.splice(index, 1);
			}
		},
	};

	return { credits, movements, creditRepository, movementRepository };
}

describe("eliminar crédito", () => {
	it("elimina el crédito y los movimientos asociados", () => {
		const { credits, movements, creditRepository, movementRepository } =
			createRepositories();
		const credit = new CreateCreditUseCase(
			creditRepository,
			movementRepository,
		).execute(form);
		new RegisterCreditPaymentUseCase(
			creditRepository,
			movementRepository,
		).execute(credit.id, payment);
		expect(movements).toHaveLength(2);

		new DeleteCreditUseCase(creditRepository, movementRepository).execute(
			credit.id,
		);

		expect(credits).toHaveLength(0);
		expect(movements).toHaveLength(0);
	});
});
