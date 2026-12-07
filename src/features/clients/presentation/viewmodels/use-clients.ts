"use client";

import { notifyDataChanged } from "../../../../shared/hooks/data-events";
import { useRemoteData } from "../../../../shared/hooks/use-remote-data";
import {
	getClientsOverviewUseCase,
	saveClientUseCase,
} from "../../di/client-use-cases";
import type { Client } from "../../domain/models/client";
import type { ClientForm } from "../../domain/models/client-form";

function loadClients() {
	return getClientsOverviewUseCase.execute();
}

/** Datos de Clientes: carga y guardado. */
export function useClients() {
	const { data, error, isLoading, reload, retry } = useRemoteData(
		loadClients,
		"No se pudieron cargar los clientes.",
	);

	/** Lanza el error de la API (por ejemplo, un nombre repetido) para que el formulario lo muestre. */
	const saveClient = async (form: ClientForm, current?: Client) => {
		await saveClientUseCase.execute(form, current);
		await reload();
		notifyDataChanged();
	};

	return { data, error, isLoading, retry, saveClient };
}
