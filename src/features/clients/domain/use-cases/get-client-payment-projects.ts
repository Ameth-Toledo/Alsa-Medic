import type { ClientPaymentProject } from "../models/client-payment-project";
import type { ClientAccountPort } from "../repositories/client-account-port";

export class GetClientPaymentProjectsUseCase {
	constructor(private readonly account: ClientAccountPort) {}

	execute(): Promise<ClientPaymentProject[]> {
		return this.account.getProjects();
	}
}
