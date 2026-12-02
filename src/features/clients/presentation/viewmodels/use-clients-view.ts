"use client";

import { useMemo, useState } from "react";
import { getInitials } from "../../../../core/lib/text";
import { filterClients } from "../../domain/filter-clients";
import type { Client } from "../../domain/models/client";
import type { ClientFigures } from "../../domain/models/client-figures";
import { printClientStatements } from "../lib/client-statements";
import type { ClientModalState } from "../models/client-modal-state";
import type { ClientRow } from "../models/client-row";
import { useClients } from "./use-clients";

function toRow(client: Client, figures: ClientFigures): ClientRow {
	return {
		...figures,
		client,
		initials: getInitials(client.name),
		detailHref: `/clientes/detalle?id=${encodeURIComponent(client.id)}`,
	};
}

/** Estado de la pantalla: búsqueda, modal y filas listas para pintar. */
export function useClientsView() {
	const { data, error, isLoading, retry, saveClient } = useClients();
	const [query, setQuery] = useState("");
	const [modal, setModal] = useState<ClientModalState>(null);
	const [isClientOpen, setIsClientOpen] = useState(false);

	const rows = useMemo<ClientRow[]>(
		() =>
			data
				? filterClients(data.clients, query).map((client) =>
						toRow(client, data.figures[client.id]),
					)
				: [],
		[data, query],
	);

	const statementRows = useMemo<ClientRow[]>(
		() =>
			data
				? data.clients.map((client) =>
						toRow(client, data.figures[client.id]),
					)
				: [],
		[data],
	);

	return {
		summary: data?.summary,
		error,
		isLoading,
		retry,
		saveClient,
		query,
		rows,
		modal,
		isClientOpen,
		hasClients: (data?.clients.length ?? 0) > 0,
		search: setQuery,
		clearSearch: () => setQuery(""),
		printStatements: () => {
			if (data) printClientStatements(statementRows, data.summary);
		},
		openCreate: () => {
			setModal({});
			setIsClientOpen(true);
		},
		openEdit: (client: Client) => {
			setModal({ client });
			setIsClientOpen(true);
		},
		closeModal: () => setIsClientOpen(false),
	};
}
