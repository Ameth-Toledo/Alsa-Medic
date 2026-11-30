export type ProjectDetailModalState =
	| { kind: "edit" }
	| { kind: "delete" }
	| { kind: "sale" }
	| { kind: "transaction"; type: "Ingreso" | "Egreso" }
	| null;
