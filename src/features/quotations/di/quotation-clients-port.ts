import { clientRepository } from "../../clients/di/client-repository";
import { QuotationClientsAdapter } from "../data/repositories/quotation-clients-adapter";
import type { QuotationClientsPort } from "../domain/repositories/quotation-clients-port";

export const quotationClientsPort: QuotationClientsPort = new QuotationClientsAdapter(
	clientRepository,
);
