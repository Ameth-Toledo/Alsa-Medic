import { ChangePasswordUseCase } from "../domain/use-cases/change-password";
import { GetCurrentSessionUseCase } from "../domain/use-cases/get-current-session";
import { LoginUseCase } from "../domain/use-cases/login";
import { LogoutUseCase } from "../domain/use-cases/logout";
import { adminAccountRepository, passwordHasher, sessionRepository } from "./auth-repositories";

export const loginUseCase = new LoginUseCase(adminAccountRepository, sessionRepository, passwordHasher);
export const changePasswordUseCase = new ChangePasswordUseCase(
	adminAccountRepository,
	sessionRepository,
	passwordHasher,
);
export const getCurrentSessionUseCase = new GetCurrentSessionUseCase(sessionRepository);
export const logoutUseCase = new LogoutUseCase(sessionRepository);
