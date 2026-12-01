import { localStorageClientRepository } from "../data/repositories/local-storage-client-repository";
import type { ClientRepository } from "../domain/repositories/client-repository";

export const clientRepository: ClientRepository = localStorageClientRepository;
