import { GetClientDetailUseCase } from "../domain/use-cases/get-client-detail";
import { GetClientsOverviewUseCase } from "../domain/use-cases/get-clients-overview";
import { GetClientPaymentProjectsUseCase } from "../domain/use-cases/get-client-payment-projects";
import { RegisterClientPaymentUseCase } from "../domain/use-cases/register-client-payment";
import { SaveClientUseCase } from "../domain/use-cases/save-client";
import { clientAccountPort } from "./client-account-port";
import { clientRepository } from "./client-repository";
import { clientSalesPort } from "./client-sales-port";

export const getClientsOverviewUseCase = new GetClientsOverviewUseCase(
	clientRepository,
	clientSalesPort,
);
export const saveClientUseCase = new SaveClientUseCase(clientRepository);
export const getClientDetailUseCase = new GetClientDetailUseCase(clientRepository, clientAccountPort);
export const registerClientPaymentUseCase = new RegisterClientPaymentUseCase(clientAccountPort);
export const getClientPaymentProjectsUseCase = new GetClientPaymentProjectsUseCase(clientAccountPort);
