export const navigationSections = ["Menú", "Finanzas"] as const;

export type NavigationSection = (typeof navigationSections)[number];
