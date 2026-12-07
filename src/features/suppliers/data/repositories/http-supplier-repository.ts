import { unwrap, unwrapEmpty } from "../../../../core/http/api-error";
import type { HttpClient } from "../../../../core/http/http-client";
import type { Supplier } from "../../domain/models/supplier";
import type { SupplierInput } from "../../domain/models/supplier-input";
import type { SupplierRepository } from "../../domain/repositories/supplier-repository";
import type { SupplierApi } from "../models/supplier-api";

const BASE = "/api/v1/suppliers";
const url = (id: string) => `${BASE}/${encodeURIComponent(id)}`;

export function toSupplier(api: SupplierApi): Supplier {
	return {
		id: api.id,
		number: api.number,
		name: api.name,
		contact: api.contact ?? undefined,
		phone: api.phone ?? undefined,
		email: api.email ?? undefined,
		rfc: api.rfc ?? undefined,
		address: api.address ?? undefined,
		notes: api.notes ?? undefined,
	};
}

function toBody(input: SupplierInput) {
	return {
		name: input.name,
		contact: input.contact ?? null,
		phone: input.phone ?? null,
		email: input.email ?? null,
		rfc: input.rfc ?? null,
		address: input.address ?? null,
		notes: input.notes ?? null,
	};
}

export class HttpSupplierRepository implements SupplierRepository {
	constructor(private readonly http: HttpClient) {}

	async getSuppliers(): Promise<Supplier[]> {
		const response = await this.http.get<SupplierApi[]>(BASE);
		return unwrap(response, "No se pudieron cargar los proveedores.").map(toSupplier);
	}

	async getSupplier(id: string): Promise<Supplier | undefined> {
		const response = await this.http.get<SupplierApi>(url(id));
		if (!response.ok && response.status === 404) return undefined;
		return toSupplier(unwrap(response, "No se pudo cargar el proveedor."));
	}

	async createSupplier(input: SupplierInput): Promise<Supplier> {
		const response = await this.http.post<SupplierApi>(BASE, toBody(input));
		return toSupplier(unwrap(response, "No se pudo guardar el proveedor."));
	}

	async updateSupplier(id: string, input: SupplierInput): Promise<Supplier> {
		const response = await this.http.put<SupplierApi>(url(id), toBody(input));
		return toSupplier(unwrap(response, "No se pudo guardar el proveedor."));
	}

	async deleteSupplier(id: string): Promise<void> {
		unwrapEmpty(await this.http.delete(url(id)), "No se pudo eliminar el proveedor.");
	}
}
