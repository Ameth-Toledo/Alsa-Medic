import { describe, expect, it } from "vitest";
import type { Credit } from "../models/credit";
import type { CreditForm } from "../models/credit-form";
import type { CreditMovement } from "../models/credit-movement";
import type { CreditRepository } from "../repositories/credit-repository";
import type { CreditMovementRepository } from "../repositories/credit-movement-repository";
import { CreateCreditUseCase } from "./create-credit";
import { GetCreditsOverviewUseCase } from "./get-credits-overview";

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

	return { creditRepository, movementRepository };
}

describe("resumen de créditos", () => {
	it("ordena del más reciente al más antiguo y suma el pasivo", () => {
		const { creditRepository, movementRepository } = createRepositories();
		const create = new CreateCreditUseCase(
			creditRepository,
			movementRepository,
		);
		create.execute(form);
		create.execute({ ...form, creditor: "Socio" });

		const overview = new GetCreditsOverviewUseCase(creditRepository).execute();

		expect(overview.credits.map((credit) => credit.folio)).toEqual([
			"CRED-002",
			"CRED-001",
		]);
		expect(overview.summary).toEqual({
			total: 2,
			active: 2,
			payable: 2000,
			interestPaid: 0,
		});
	});
});
