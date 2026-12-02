import type { BankLedgerPort } from "../../domain/repositories/bank-ledger-port";
import type { LedgerSource } from "../models/ledger-source";

export class BankLedgerAdapter implements BankLedgerPort {
	constructor(private readonly source: LedgerSource) {}

	getMovements() {
		return this.source.execute().map(
			({ id, number, date, type, amount, category, concept, code }) => ({
				id,
				number,
				date,
				type,
				amount,
				category,
				concept,
				code,
			}),
		);
	}
}
