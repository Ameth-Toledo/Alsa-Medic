import type { SystemSnapshot } from "../../features/assistant/domain/models/system-snapshot";

/** Foto fija del sistema para probar las respuestas del asistente sin servidor. */
export const assistantSnapshotFixture: SystemSnapshot = {
	"sales": [
		{
			"folio": "VTA-0010",
			"client": "Dr. Alex de la Cruz Guillen",
			"total": 1500,
			"paid": 0,
			"balance": 1500,
			"status": "Pendiente"
		},
		{
			"folio": "VTA-0009",
			"client": "Clínica San Rafael",
			"total": 2400,
			"paid": 2400,
			"balance": 0,
			"status": "Pagada"
		},
		{
			"folio": "VTA-0008",
			"client": "Hospital General",
			"total": 1800,
			"paid": 600,
			"balance": 1200,
			"status": "Parcial"
		}
	],
	"projects": [
		{
			"name": "Proyecto Alpha",
			"code": "PRY-001",
			"status": "Activo",
			"href": "/proyectos/detalle?id=pro-1",
			"billed": 2400,
			"collected": 2400,
			"due": 0,
			"expenses": 1850,
			"profit": 550
		},
		{
			"name": "Proyecto Beta",
			"code": "PRY-002",
			"status": "Activo",
			"href": "/proyectos/detalle?id=pro-2",
			"billed": 0,
			"collected": 0,
			"due": 0,
			"expenses": 2300,
			"profit": -2300
		},
		{
			"name": "Surtido de curación para consultorios",
			"code": "PRY-003",
			"status": "Completado",
			"href": "/proyectos/detalle?id=pro-3",
			"billed": 0,
			"collected": 12760,
			"due": 0,
			"expenses": 0,
			"profit": 12760
		},
		{
			"name": "Mantenimiento de esterilizadores",
			"code": "PRY-004",
			"status": "Pausado",
			"href": "/proyectos/detalle?id=pro-4",
			"billed": 0,
			"collected": 0,
			"due": 0,
			"expenses": 0,
			"profit": 0
		}
	],
	"suppliers": [
		{
			"name": "Distribuidora Médica Ficticia del Centro",
			"href": "/proveedores/detalle?id=prv-1",
			"invested": 14783.5,
			"paid": 8000,
			"balance": 6783.5
		},
		{
			"name": "Insumos Quirúrgicos Demo",
			"href": "/proveedores/detalle?id=prv-2",
			"invested": 22842.75,
			"paid": 15314,
			"balance": 7528.75
		},
		{
			"name": "Guantes y Curación Ejemplo",
			"href": "/proveedores/detalle?id=prv-3",
			"invested": 10730,
			"paid": 10730,
			"balance": 0
		},
		{
			"name": "Equipos Hospitalarios Prueba",
			"href": "/proveedores/detalle?id=prv-4",
			"invested": 26400.42,
			"paid": 20000,
			"balance": 6400.42
		},
		{
			"name": "Textiles Clínicos Modelo",
			"href": "/proveedores/detalle?id=prv-5",
			"invested": 0,
			"paid": 0,
			"balance": 0
		}
	],
	"movements": [
		{
			"date": "2026-11-25",
			"type": "Egreso",
			"amount": 8000
		},
		{
			"date": "2026-11-20",
			"type": "Ingreso",
			"amount": 1843.25
		},
		{
			"date": "2026-11-03",
			"type": "Egreso",
			"amount": 2300
		},
		{
			"date": "2026-10-10",
			"type": "Ingreso",
			"amount": 2400
		},
		{
			"date": "2026-10-02",
			"type": "Ingreso",
			"amount": 600
		},
		{
			"date": "2026-09-30",
			"type": "Egreso",
			"amount": 14200
		},
		{
			"date": "2026-09-24",
			"type": "Ingreso",
			"amount": 12760
		},
		{
			"date": "2026-09-12",
			"type": "Ingreso",
			"amount": 18500
		},
		{
			"date": "2026-08-30",
			"type": "Egreso",
			"amount": 1850
		},
		{
			"date": "2026-08-28",
			"type": "Egreso",
			"amount": 20000
		},
		{
			"date": "2026-08-25",
			"type": "Ingreso",
			"amount": 38400
		},
		{
			"date": "2026-07-18",
			"type": "Egreso",
			"amount": 10730
		},
		{
			"date": "2026-07-04",
			"type": "Egreso",
			"amount": 5600
		},
		{
			"date": "2026-06-06",
			"type": "Egreso",
			"amount": 15314
		},
		{
			"date": "2026-06-04",
			"type": "Ingreso",
			"amount": 60000
		}
	],
	"creditIncome": 60000,
	"creditPayments": 5600,
	"inventoryCost": 22344.16
};
