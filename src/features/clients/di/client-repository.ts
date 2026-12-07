import { httpClient } from "../../../core/http/di/http-client";
import { HttpClientsRepository } from "../data/repositories/http-clients-repository";
import type { ClientRepository } from "../domain/repositories/client-repository";

export const clientRepository: ClientRepository = new HttpClientsRepository(httpClient);
