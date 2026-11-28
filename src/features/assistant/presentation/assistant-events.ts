const EVENT = "alsa-medic:open-assistant";

export function openAssistant() {
	window.dispatchEvent(new Event(EVENT));
}

export function subscribeToOpenAssistant(listener: () => void) {
	window.addEventListener(EVENT, listener);
	return () => window.removeEventListener(EVENT, listener);
}
