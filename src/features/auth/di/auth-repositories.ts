import { httpClient } from "../../../core/http/di/http-client";
import { HttpLoginRepository } from "../data/repositories/http-login-repository";
import { localStorageSessionRepository } from "../data/repositories/local-storage-session-repository";

export const loginRepository = new HttpLoginRepository(httpClient);
export const sessionRepository = localStorageSessionRepository;
