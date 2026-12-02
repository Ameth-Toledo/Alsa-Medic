import { describe, expect, it } from "vitest";
import type { Credit } from "../models/credit";
import type { CreditForm } from "../models/credit-form";
import type { CreditMovement } from "../models/credit-movement";
import type { CreditRepository } from "../repositories/credit-repository";
import type { CreditMovementRepository } from "../repositories/credit-movement-repository";
import { CreateCreditUseCase } from "./create-credit";

const form: CreditForm = {
	creditor: " Banco del Norte ",
	calculationMethod: "rate",
	amount: "1000",
	annualRate: "12",
	fixedTotal: "",
	termMonths: "12",
	date: "2026-01-10",
	notes: " Capital de trabajo ",
};

function createRepositories() {
	const credits: Credit[] = [];
	const movements: CreditMovement[] = [];
	const creditRepository: CreditRepository = {
		getCredits: () => [...credits],
		saveCredit: (credit) => credits.push(credit),
		deleteCredit: () => {},
	};
	const movementRepository: CreditMovementRepository = {
		getMovements: () => [...movements],
		saveMovement: (movement) => movements.push(movement),
		deleteMovementsForCredit: () => {},
	};

	return { credits, movements, creditRepository, movementRepository };
}

describe("registrar crédito", () => {
	it("genera folio consecutivo, tabla de amortización e ingreso automático", () => {
		const { credits, movements, creditRepository, movementRepository } =
			createRepositories();
		const useCase = new CreateCreditUseCase(
			creditRepository,
			movementRepository,
		);

		const credit = useCase.execute(form);
		const second = useCase.execute({ ...form, creditor: "Socio" });

		expect(credit).toMatchObject({
			number: 1,
			folio: "CRED-001",
			creditor: "Banco del Norte",
			amount: 1000,
			installment: 88.85,
			notes: "Capital de trabajo",
		});
		expect(credit.schedule).toHaveLength(12);
		expect(credit.schedule[0]).toMatchObject({
			number: 1,
			dueDate: "2026-02-10",
			interest: 10,
			principal: 78.85,
		});
		expect(second.folio).toBe("CRED-002");
		expect(credits).toHaveLength(2);
		expect(movements[0]).toMatchObject({
			type: "Ingreso",
			category: "Crédito recibido",
			amount: 1000,
			creditId: credit.id,
		});
	});

	it("rechaza un formulario inválido", () => {
		const { creditRepository, movementRepository } = createRepositories();

		expect(() =>
			new CreateCreditUseCase(creditRepository, movementRepository).execute({
				...form,
				creditor: "",
			}),
		).toThrow("Escribe quién te presta.");
	});
});
