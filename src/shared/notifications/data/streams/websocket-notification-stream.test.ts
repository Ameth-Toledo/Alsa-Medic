import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createRecordingHttpClient, failure, ok } from '../../../../core/http/recording-http-client';
import type { Notification } from '../../domain/models/notification';
import { WebSocketNotificationStream } from './websocket-notification-stream';

class FakeSocket {
	static all: FakeSocket[] = [];
	onopen: (() => void) | null = null;
	onmessage: ((event: { data: string }) => void) | null = null;
	onclose: (() => void) | null = null;
	closed = false;
	constructor(readonly url: string) {
		FakeSocket.all.push(this);
	}
	close() {
		this.closed = true;
	}
}

const factory = (url: string) => new FakeSocket(url) as unknown as WebSocket;
const flush = () => vi.advanceTimersByTimeAsync(0);

beforeEach(() => {
	vi.useFakeTimers();
	FakeSocket.all = [];
});
afterEach(() => vi.useRealTimers());

function setup(baseUrl: string | null = 'wss://api.test', respond = () => ok({ ticket: 'abc 123', expires_at: '' }) as never) {
	const { http, calls } = createRecordingHttpClient(respond);
	const stream = new WebSocketNotificationStream(http, baseUrl, factory);
	const received: Notification[] = [];
	const status: boolean[] = [];
	const stop = stream.subscribe((n) => received.push(n), (s) => status.push(s));

	return { calls, received, status, stop };
}

describe('WebSocketNotificationStream', () => {
	it('pide un ticket y abre el websocket directo a la API con él', async () => {
		const { calls, status } = setup();
		await flush();

		expect(calls[0]).toMatchObject({ method: 'POST', path: '/api/v1/ws/ticket' });
		expect(FakeSocket.all[0].url).toBe('wss://api.test/api/v1/ws?ticket=abc%20123');

		FakeSocket.all[0].onopen?.();
		expect(status).toEqual([true]);
	});

	it('entrega los avisos adaptados y descarta mensajes ilegibles', async () => {
		const { received } = setup();
		await flush();
		const socket = FakeSocket.all[0];

		socket.onmessage?.({ data: 'no es json' });
		socket.onmessage?.({ data: JSON.stringify({ type: 'otro' }) });
		socket.onmessage?.({
			data: JSON.stringify({
				type: 'notification',
				notification: {
					id: 'n1', type: 'stock_out', title: 'Producto agotado', body: 'Guantes se agotó (0 pza).',
					entity_type: 'product', entity_id: 'p1', read: false, created_at: '2026-12-07T10:00:00Z',
				},
			}),
		});

		expect(received).toHaveLength(1);
		expect(received[0]).toMatchObject({ id: 'n1', type: 'stock_out', href: '/inventario' });
	});

	it('si se corta, reintenta con espera creciente y vuelve a pedir ticket', async () => {
		const { calls, status } = setup();
		await flush();
		FakeSocket.all[0].onopen?.();
		FakeSocket.all[0].onclose?.();
		expect(status).toEqual([true, false]);

		await vi.advanceTimersByTimeAsync(999);
		expect(FakeSocket.all).toHaveLength(1);
		await vi.advanceTimersByTimeAsync(1);
		expect(FakeSocket.all).toHaveLength(2);
		expect(calls).toHaveLength(2);

		FakeSocket.all[1].onclose?.(); // sin haber abierto: la espera sigue creciendo (2 s)
		await vi.advanceTimersByTimeAsync(1_999);
		expect(FakeSocket.all).toHaveLength(2);
		await vi.advanceTimersByTimeAsync(1);
		expect(FakeSocket.all).toHaveLength(3);
	});

	it('si no consigue el ticket (API dormida) reintenta', async () => {
		let attempts = 0;
		const { status } = setup('wss://api.test', () => (++attempts === 1 ? failure(503) : ok({ ticket: 't', expires_at: '' })) as never);
		await flush();
		expect(status).toEqual([false]);

		await vi.advanceTimersByTimeAsync(1_000);
		expect(FakeSocket.all).toHaveLength(1);
	});

	it('al cerrar el canal no reconecta y cierra el socket', async () => {
		const { stop } = setup();
		await flush();
		const socket = FakeSocket.all[0];

		stop();
		expect(socket.closed).toBe(true);
		socket.onclose?.();
		await vi.advanceTimersByTimeAsync(60_000);
		expect(FakeSocket.all).toHaveLength(1);
	});

	it('sin URL del websocket queda apagado y no llama a la API', async () => {
		const { calls, status } = setup(null);
		await flush();

		expect(calls).toHaveLength(0);
		expect(FakeSocket.all).toHaveLength(0);
		expect(status).toEqual([]);
	});
});
