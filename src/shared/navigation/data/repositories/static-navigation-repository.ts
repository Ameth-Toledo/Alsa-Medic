import type { NavigationItem } from '../../domain/models/navigation-item';
import type { NavigationRepository } from '../../domain/repositories/navigation-repository';

const items: NavigationItem[] = [
	{ label: 'Dashboard', href: '/dashboard', icon: 'dashboard', section: 'Menú' },
	{ label: 'Proyectos', href: '/proyectos', icon: 'projects', section: 'Menú' },
	{ label: 'Cotizaciones', href: '/cotizaciones', icon: 'quotations', section: 'Menú' },
	{ label: 'Ventas', href: '/ventas', icon: 'sales', section: 'Menú' },
	{ label: 'Inventario', href: '/inventario', icon: 'inventory', section: 'Menú' },
	{ label: 'Clientes', href: '/clientes', icon: 'customers', section: 'Menú' },
	{ label: 'Proveedores', href: '/proveedores', icon: 'suppliers', section: 'Menú' },
	{ label: 'Bancos', href: '/bancos', icon: 'bank', section: 'Finanzas' },
	{ label: 'Ingresos y Egresos', href: '/ingresos-egresos', icon: 'transactions', section: 'Finanzas' },
	{ label: 'Créditos', href: '/creditos', icon: 'credits', section: 'Finanzas' },
	{ label: 'Impuestos', href: '/impuestos', icon: 'taxes', section: 'Finanzas' },
	{ label: 'Reportes', href: '/reportes', icon: 'reports', section: 'Finanzas' },
];

export const staticNavigationRepository: NavigationRepository = {
	getItems: () => items,
};
