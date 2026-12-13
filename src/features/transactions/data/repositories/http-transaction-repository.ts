import { unwrap, unwrapEmpty } from "../../../../core/http/api-error";
import type { HttpClient } from "../../../../core/http/http-client";
import type { Transaction } from "../../domain/models/transaction";
import type { TransactionCategory } from "../../domain/models/transaction-category";
import type { TransactionInput } from "../../domain/models/transaction-input";
import type { TransactionRepository } from "../../domain/repositories/transaction-repository";
import type { CategoryApi, TransactionApi } from "../models/transaction-api";

const PATH = "/api/v1/transactions";

export function toTransaction(api: TransactionApi): Transaction {
	return {
		id: api.id,
		number: api.number,
		date: api.date,
		type: api.type,
		amount: api.amount,
		category: api.category,
		concept: api.concept,
		automatic: api.automatic,
		projectId: api.project_id ?? undefined,
		projectName: api.project ?? undefined,
		code: api.folio,
		saleFolio: api.sale_folio ?? undefined,
		salePaymentId: api.sale_payment_id ?? undefined,
	};
}

function toBody(input: TransactionInput) {
	return {
		type: input.type,
		amount: input.amount,
		date: input.date,
		category: input.category,
		concept: input.concept,
		project_id: input.projectId ?? null,
	};
}

export class HttpTransactionRepository implements TransactionRepository {
	constructor(private readonly http: HttpClient) {}

	async getTransactions(): Promise<Transaction[]> {
		const response = await this.http.get<TransactionApi[]>(PATH);
		return unwrap(response, "No se pudieron cargar los movimientos.").map(toTransaction);
	}

	async getCategories(): Promise<TransactionCategory[]> {
		const response = await this.http.get<CategoryApi[]>(`${PATH}/categories`);
		return unwrap(response, "No se pudieron cargar las categorías.");
	}

	async createTransaction(input: TransactionInput): Promise<Transaction> {
		const response = await this.http.post<TransactionApi>(PATH, toBody(input));
		return toTransaction(unwrap(response, "No se pudo guardar el movimiento."));
	}

	async updateTransaction(id: string, input: TransactionInput): Promise<Transaction> {
		const response = await this.http.put<TransactionApi>(`${PATH}/${encodeURIComponent(id)}`, toBody(input));
		return toTransaction(unwrap(response, "No se pudo guardar el movimiento."));
	}

	async deleteTransaction(id: string): Promise<void> {
		unwrapEmpty(await this.http.delete(`${PATH}/${encodeURIComponent(id)}`), "No se pudo eliminar el movimiento.");
	}
}
