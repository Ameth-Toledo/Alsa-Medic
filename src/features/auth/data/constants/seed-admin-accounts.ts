import type { AdminAccount } from "../../domain/models/admin-account";

/**
 * Las dos cuentas de administrador. Solo se guarda el hash de la contraseña
 * temporal; al primer acceso cada quien debe cambiarla.
 */
export const seedAdminAccounts: AdminAccount[] = [
	{
		id: "adm-1",
		name: "Administrador 1",
		email: "admin1@alsamedic.com",
		salt: "b2211603600d7bb1919d8c6521fe6d3e",
		passwordHash: "51a2e132216593e2325f8a0a118a067c7ed3a64b12f395ef3b79d1e7471b1bf2",
		mustChangePassword: true,
	},
	{
		id: "adm-2",
		name: "Administrador 2",
		email: "admin2@alsamedic.com",
		salt: "5f17e1254ffc883e2c0c51bb3c33a9f7",
		passwordHash: "da7a914a50adcfaff0cf216a659ec906b5102ac23ce7ac0a665aa91899980c9f",
		mustChangePassword: true,
	},
];
