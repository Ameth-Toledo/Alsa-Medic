import type { Supplier } from "../../domain/models/supplier";

/** Datos ficticios. */
export const seedSuppliers: Supplier[] = [
	{
		id: "prv-1",
		number: 1,
		name: "Distribuidora Médica Ficticia del Centro",
		contact: "Mariana Ejemplo",
		phone: "55 0000 0101",
		email: "ventas@dmficticia.example",
		rfc: "DMF150101AA1",
		address: "Av. de Prueba 100, Col. Ejemplo, CDMX",
		notes: "Entrega los martes.",
	},
	{
		id: "prv-2",
		number: 2,
		name: "Insumos Quirúrgicos Demo",
		contact: "Carlos Muestra",
		phone: "33 0000 0202",
		email: "contacto@iqdemo.example",
		rfc: "IQD180315BB2",
	},
	{
		id: "prv-3",
		number: 3,
		name: "Guantes y Curación Ejemplo",
		contact: "Lucía Prueba",
		phone: "81 0000 0303",
		email: "pedidos@gcejemplo.example",
		rfc: "GCE200720CC3",
	},
	{
		id: "prv-4",
		number: 4,
		name: "Equipos Hospitalarios Prueba",
		contact: "Andrés Ficticio",
		phone: "222 000 0404",
		email: "cobranza@ehprueba.example",
		rfc: "EHP120905DD4",
		address: "Calle Muestra 45, Puebla",
	},
	{ id: "prv-5", number: 5, name: "Textiles Clínicos Modelo" },
];
