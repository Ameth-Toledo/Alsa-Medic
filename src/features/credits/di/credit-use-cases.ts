import { CreateCreditUseCase } from "../domain/use-cases/create-credit";
import { DeleteCreditUseCase } from "../domain/use-cases/delete-credit";
import { GetCreditsOverviewUseCase } from "../domain/use-cases/get-credits-overview";
import { RegisterCreditPaymentUseCase } from "../domain/use-cases/register-credit-payment";
import { creditMovementRepository } from "./credit-movement-repository";
import { creditRepository } from "./credit-repository";

export const getCreditsOverviewUseCase = new GetCreditsOverviewUseCase(
	creditRepository,
);
export const createCreditUseCase = new CreateCreditUseCase(
	creditRepository,
	creditMovementRepository,
);
export const registerCreditPaymentUseCase = new RegisterCreditPaymentUseCase(
	creditRepository,
	creditMovementRepository,
);
export const deleteCreditUseCase = new DeleteCreditUseCase(
	creditRepository,
	creditMovementRepository,
);
