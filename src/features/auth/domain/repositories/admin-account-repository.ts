import type { AdminAccount } from "../models/admin-account";

export interface AdminAccountRepository {
	getAccounts(): AdminAccount[];
	saveAccount(account: AdminAccount): void;
}
