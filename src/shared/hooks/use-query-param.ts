"use client";

import { useEffect, useState } from "react";

/** `undefined` mientras se lee la URL; `null` si no viene el parámetro. */
export function useQueryParam(name: string) {
	const [value, setValue] = useState<string | null | undefined>(undefined);

	useEffect(() => {
		setValue(new URLSearchParams(window.location.search).get(name));
	}, [name]);

	return value;
}
