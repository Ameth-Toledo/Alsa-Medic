import Badge from "../../../../shared/components/kit/badge";
import type { BadgeTone } from "../../../../shared/components/kit/badge-tone";
import type { QuotationStatus } from "../../domain/models/quotation-status";
import type { QuotationStatusBadgeProps } from "../models/quotation-status-badge-props";

const tones: Record<QuotationStatus, BadgeTone> = {
	Borrador: "gray",
	Enviada: "blue",
	Aceptada: "green",
	Rechazada: "red",
	"Convertida en venta": "cyan",
};

export default function QuotationStatusBadge({ status }: QuotationStatusBadgeProps) {
	return <Badge tone={tones[status]}>{status}</Badge>;
}
