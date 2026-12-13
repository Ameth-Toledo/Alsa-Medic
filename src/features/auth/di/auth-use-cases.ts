import { ChangePasswordUseCase } from "../domain/use-cases/change-password";
import { GetCurrentSessionUseCase } from "../domain/use-cases/get-current-session";
import { LoginUseCase } from "../domain/use-cases/login";
import { LogoutUseCase } from "../domain/use-cases/logout";
import { loginRepository, passwordRepository, sessionRepository } from "./auth-repositories";

export const loginUseCase = new LoginUseCase(loginRepository, sessionRepository);
export const getCurrentSessionUseCase = new GetCurrentSessionUseCase(sessionRepository);
export const changePasswordUseCase = new ChangePasswordUseCase(passwordRepository);
export const logoutUseCase = new LogoutUseCase(loginRepository, sessionRepository);
