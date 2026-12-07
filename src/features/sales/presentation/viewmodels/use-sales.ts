"use client";

import { useRemoteData } from "../../../../shared/hooks/use-remote-data";
import { createSaleUseCase, getSalesUseCase } from "../../di/sale-use-cases";
import type { CreateSaleInput } from "../../domain/models/create-sale-input";
import type { Sale } from "../../domain/models/sale";

function loadSales() {
	return getSalesUseCase.execute();
}

export function useSales() {
	const { data, error, isLoading, reload, retry } = useRemoteData(loadSales, "No se pudieron cargar las ventas.");

	/** Lanza el error de la API (por ejemplo, stock insuficiente) para que el formulario lo muestre. */
	const createSale = async (input: CreateSaleInput): Promise<Sale> => {
		const sale = await createSaleUseCase.execute(input);
		await reload();
		return sale;
	};

	return { sales: data ?? [], isLoading, error, createSale, retry };
}
