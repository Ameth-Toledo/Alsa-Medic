import type { AdminAccount } from "../../domain/models/admin-account";
import type { AdminAccountRepository } from "../../domain/repositories/admin-account-repository";
import { seedAdminAccounts } from "../constants/seed-admin-accounts";
import { ADMIN_ACCOUNTS_KEY } from "../constants/storage-keys";

function readStored(): AdminAccount[] {
	if (typeof localStorage === "undefined") return [];
	try {
		const parsed: unknown = JSON.parse(localStorage.getItem(ADMIN_ACCOUNTS_KEY) ?? "[]");
		return Array.isArray(parsed) ? (parsed as AdminAccount[]) : [];
	} catch {
		return [];
	}
}

/** Las cuentas base más los cambios de contraseña guardados en este navegador. */
export const localStorageAdminAccountRepository: AdminAccountRepository = {
	getAccounts() {
		const stored = readStored();
		return seedAdminAccounts.map(
			(account) => stored.find((item) => item.id === account.id) ?? account,
		);
	},

	saveAccount(account) {
		if (typeof localStorage === "undefined") return;
		const stored = readStored().filter((item) => item.id !== account.id);
		localStorage.setItem(ADMIN_ACCOUNTS_KEY, JSON.stringify([...stored, account]));
	},
};
