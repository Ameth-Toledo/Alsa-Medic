import { GetCurrentSessionUseCase } from "../domain/use-cases/get-current-session";
import { LoginUseCase } from "../domain/use-cases/login";
import { LogoutUseCase } from "../domain/use-cases/logout";
import { loginRepository, sessionRepository } from "./auth-repositories";

export const loginUseCase = new LoginUseCase(loginRepository, sessionRepository);
export const getCurrentSessionUseCase = new GetCurrentSessionUseCase(sessionRepository);
export const logoutUseCase = new LogoutUseCase(loginRepository, sessionRepository);
