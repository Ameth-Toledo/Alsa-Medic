import { GetClientsOverviewUseCase } from "../domain/use-cases/get-clients-overview";
import { SaveClientUseCase } from "../domain/use-cases/save-client";
import { clientRepository } from "./client-repository";
import { clientSalesPort } from "./client-sales-port";

export const getClientsOverviewUseCase = new GetClientsOverviewUseCase(
	clientRepository,
	clientSalesPort,
);
export const saveClientUseCase = new SaveClientUseCase(clientRepository);
