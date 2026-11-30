/**
 * Permite que una vista (otra isla de React) defina la ruta de la barra
 * superior con datos que solo se conocen en el navegador.
 */
export interface Breadcrumb {
	parentLabel: string;
	parentHref: string;
	current: string;
}
