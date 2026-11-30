import { localStorageSalePaymentIncomeRepository } from "../data/repositories/local-storage-sale-payment-income-repository";
import type { SalePaymentIncomeRepository } from "../domain/repositories/sale-payment-income-repository";

export const salePaymentIncomeRepository: SalePaymentIncomeRepository =
	localStorageSalePaymentIncomeRepository;
