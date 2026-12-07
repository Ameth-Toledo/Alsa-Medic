import { httpClient } from "../../../core/http/di/http-client";
import { HttpClientSalesAdapter } from "../data/repositories/http-client-sales-adapter";
import type { ClientSalesPort } from "../domain/repositories/client-sales-port";

export const clientSalesPort: ClientSalesPort = new HttpClientSalesAdapter(httpClient);
