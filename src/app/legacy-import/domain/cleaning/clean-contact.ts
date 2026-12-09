import type { CleaningContext } from "../models/cleaning-context";
import type { ContactFields } from "../models/contact-fields";
import { tidyText } from "./tidy-text";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const rfcPattern = /^[A-ZÑ&]{3,4}\d{6}[A-Z0-9]{3}$/;

/** Datos de contacto de un cliente o proveedor, ya limpios y dentro de los largos de la base. */
export function cleanContact<T extends ContactFields>(party: T, context: CleaningContext): T {
	const label = tidyText(party.name, context, { max: 200 }) ?? "Sin nombre";
	if (label === "Sin nombre") context.warn("Hay un cliente o proveedor sin nombre; quedó como «Sin nombre».");

	let email = tidyText(party.email, context, { max: 150 })?.toLowerCase();
	if (email && !emailPattern.test(email)) {
		context.warn(`${label}: el correo «${email}» no es válido y se omitió.`);
		context.fixed("Correos inválidos omitidos");
		email = undefined;
	}

	let rfc = tidyText(party.rfc, context)?.toUpperCase().replace(/[\s-]/g, "");
	if (rfc && rfc.length > 13) {
		context.warn(`${label}: el RFC «${rfc}» tiene más de 13 caracteres y se omitió.`);
		context.fixed("RFC demasiado largos omitidos");
		rfc = undefined;
	} else if (rfc && !rfcPattern.test(rfc)) {
		context.warn(`${label}: el RFC «${rfc}» no tiene el formato habitual; revísalo.`);
	}

	return {
		...party,
		name: label,
		contact: tidyText(party.contact, context, { max: 150 }),
		phone: tidyText(party.phone, context, { max: 30 }),
		email,
		rfc,
		notes: tidyText(party.notes, context, { multiline: true }),
	};
}
