export const creditMovementTypes = ["Ingreso", "Egreso"] as const;

export type CreditMovementType = (typeof creditMovementTypes)[number];
