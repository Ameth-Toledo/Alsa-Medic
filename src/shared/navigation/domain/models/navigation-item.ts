import type { NavigationIcon } from './navigation-icon';
import type { NavigationSection } from './navigation-section';

export interface NavigationItem {
	label: string;
	href: string;
	icon: NavigationIcon;
	section: NavigationSection;
}
