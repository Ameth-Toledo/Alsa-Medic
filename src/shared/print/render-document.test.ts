import { describe, expect, it } from "vitest";
import { escapeHtml } from "./escape-html";
import { formatDocumentContact } from "./format-document-contact";
import { renderDocumentFooter } from "./render-document-footer";
import { renderDocumentHeader } from "./render-document-header";
import { renderDocumentStats } from "./render-document-stats";
import { defaultDocumentBrand } from "./default-document-brand";
import { wrapDocument } from "./wrap-document";

const brand = { ...defaultDocumentBrand, phone: "55 0000 0000", rfc: "ABC010101AB1" };

describe("documentos con membrete", () => {
	it("escapa el texto para HTML", () => {
		expect(escapeHtml(`<b>"A" & 'B'</b>`)).toBe("&lt;b&gt;&quot;A&quot; &amp; &#39;B&#39;&lt;/b&gt;");
		expect(escapeHtml(undefined)).toBe("");
	});

	it("arma el contacto solo con lo que existe", () => {
		expect(formatDocumentContact(brand)).toBe("55 0000 0000 · RFC: ABC010101AB1");
		expect(formatDocumentContact(defaultDocumentBrand)).toBe("");
	});

	it("el membrete lleva logo, empresa, tipo, título y folio", () => {
		const html = renderDocumentHeader({
			brand,
			kicker: "Estado de cuenta",
			title: "Estado de cuenta",
			code: "VTA-0010",
			subtitle: "2 de diciembre de 2026",
		});

		expect(html).toContain('src="/assets/logo.png"');
		expect(html).toContain("Alsa Medic");
		expect(html).toContain("RFC: ABC010101AB1");
		expect(html).toContain("VTA-0010");
		expect(renderDocumentHeader({ brand, kicker: "k", title: "t" })).not.toContain("pd-code");
	});

	it("el pie agradece y trae la fecha; las tarjetas marcan el valor en alerta", () => {
		const foot = renderDocumentFooter({ brand, label: "Estado VTA-1", generatedOn: "2 dic 2026" });
		expect(foot).toContain("Gracias por su preferencia");
		expect(foot).toContain("Generado el 2 dic 2026");

		const stats = renderDocumentStats([
			{ label: "Total", value: "$1.00" },
			{ label: "Saldo", value: "$2.00", tone: "alert" },
		]);
		expect(stats.match(/class="alert"/g)).toHaveLength(1);
	});

	it("la hoja incluye la marca de agua con el logo", () => {
		expect(wrapDocument("<p>x</p>")).toContain("pd-watermark");
	});
});
