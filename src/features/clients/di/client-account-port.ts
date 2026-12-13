import { httpClient } from "../../../core/http/di/http-client";
import { HttpClientAccountAdapter } from "../data/repositories/http-client-account-adapter";
import type { ClientAccountPort } from "../domain/repositories/client-account-port";

export const clientAccountPort: ClientAccountPort = new HttpClientAccountAdapter(httpClient);
