const EVENT = "alsa-medic:data-changed";

export function notifyDataChanged() {
	window.dispatchEvent(new Event(EVENT));
}

export function subscribeToDataChanges(listener: () => void) {
	window.addEventListener(EVENT, listener);
	return () => window.removeEventListener(EVENT, listener);
}
