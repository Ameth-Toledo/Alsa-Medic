import { KeyValueList, SidePanel } from "../../../../shared/components/kit/detail";
import type { SupplierContactPanelProps } from "../models/supplier-contact-panel-props";

export default function SupplierContactPanel({ supplier }: SupplierContactPanelProps) {
	return (
		<SidePanel title="Datos de contacto">
			<KeyValueList
				items={[
					{ label: "Teléfono", value: supplier.phone ?? "—" },
					{ label: "Correo", value: supplier.email ?? "—" },
					{ label: "RFC", value: supplier.rfc ?? "—" },
					...(supplier.address ? [{ label: "Dirección", value: supplier.address }] : []),
					...(supplier.notes ? [{ label: "Notas", value: supplier.notes }] : []),
				]}
			/>
		</SidePanel>
	);
}
