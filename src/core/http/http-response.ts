export interface HttpResponse<T> {
	status: number;
	ok: boolean;
	body: T | null;
}
