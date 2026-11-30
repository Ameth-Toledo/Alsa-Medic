export const creditNoteReasons = ["Descuento", "Devolución", "Ajuste"] as const;

export type CreditNoteReason = (typeof creditNoteReasons)[number];
