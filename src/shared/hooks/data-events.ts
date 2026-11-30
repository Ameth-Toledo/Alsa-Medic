const EVENT = "alsa-medic:data-changed";
const KEY_PREFIX = "alsa-medic";

export function notifyDataChanged() {
	window.dispatchEvent(new Event(EVENT));
}

/** Avisa de cambios en esta pestaña y, con el evento `storage`, en las demás. */
export function subscribeToDataChanges(listener: () => void) {
	const handleStorage = (event: StorageEvent) => {
		if (event.key === null || event.key.startsWith(KEY_PREFIX)) listener();
	};

	window.addEventListener(EVENT, listener);
	window.addEventListener("storage", handleStorage);
	return () => {
		window.removeEventListener(EVENT, listener);
		window.removeEventListener("storage", handleStorage);
	};
}
