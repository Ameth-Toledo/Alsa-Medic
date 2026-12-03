import { localStorageAdminAccountRepository } from "../data/repositories/local-storage-admin-account-repository";
import { localStorageSessionRepository } from "../data/repositories/local-storage-session-repository";
import { pbkdf2PasswordHasher } from "../data/repositories/pbkdf2-password-hasher";

export const adminAccountRepository = localStorageAdminAccountRepository;
export const sessionRepository = localStorageSessionRepository;
export const passwordHasher = pbkdf2PasswordHasher;
