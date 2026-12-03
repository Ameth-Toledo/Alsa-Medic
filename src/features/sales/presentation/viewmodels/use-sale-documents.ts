"use client";

import { FileSignature, FileText, Receipt } from "lucide-react";
import { useMemo } from "react";
import type { Sale } from "../../domain/models/sale";
import { printAccountStatement, printQuotation } from "../lib/sale-documents";
import { printSaleTicket } from "../lib/sale-ticket";
import type { SaleDocumentItem } from "../models/sale-document-item";

/** Documentos que se pueden generar de una venta; la cotización solo si la venta viene de una. */
export function useSaleDocuments(sale: Sale | undefined): SaleDocumentItem[] {
	return useMemo(() => {
		if (!sale) return [];

		const documents: SaleDocumentItem[] = [
			{
				id: "statement",
				name: "Estado de cuenta",
				tag: "PDF · Carta",
				Icon: FileText,
				open: () => printAccountStatement(sale),
			},
			{
				id: "ticket",
				name: "Ticket de venta",
				tag: "Ticket · 80 mm",
				Icon: Receipt,
				open: () => printSaleTicket(sale),
			},
		];

		if (sale.quotationFolio) {
			documents.push({
				id: "quotation",
				name: `Cotización ${sale.quotationFolio}`,
				tag: "PDF · Carta",
				Icon: FileSignature,
				open: () => printQuotation(sale),
			});
		}

		return documents;
	}, [sale]);
}
