/** Lo que una regla de limpieza puede reportar. */
export interface CleaningContext {
	/** Anota una corrección automática (se cuentan por regla). */
	fixed(rule: string): void;
	/** Algo que la persona debe revisar. */
	warn(message: string): void;
}
