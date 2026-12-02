"use client";

import { useEffect, useState } from "react";
import { formatLongDate } from "../../core/lib/format-long-date";

/** Fecha de hoy ya escrita; vacía hasta montar, para no chocar con el HTML del servidor. */
export function useTodayLabel() {
	const [label, setLabel] = useState("");

	useEffect(() => {
		setLabel(formatLongDate(new Date()));
	}, []);

	return label;
}
