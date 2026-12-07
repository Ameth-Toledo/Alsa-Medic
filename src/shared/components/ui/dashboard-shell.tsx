"use client";

import { Bell, LogOut, Moon, PanelLeft, Settings, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useTodayLabel } from "@/shared/hooks/use-today-label";
import { useVisualViewport } from "@/shared/hooks/use-visual-viewport";
import { useCurrentBreadcrumb } from "@/shared/navigation/presentation/breadcrumb-store";
import { navigationSections } from "@/shared/navigation/domain/models/navigation-section";
import BlobatarAvatar from "@/shared/components/kit/blobatar-avatar";
import { getNavigationItemsForReact } from "@/shared/navigation/presentation/viewmodels/use-navigation-react";
import NotificationsPanel from "@/shared/notifications/presentation/components/notifications-panel";
import { useNotifications } from "@/shared/notifications/presentation/viewmodels/use-notifications";
import {
	AnimatedSidebar,
	AnimatedSidebarClose,
	AnimatedSidebarContent,
	AnimatedSidebarFooter,
	AnimatedSidebarGroup,
	AnimatedSidebarGroupContent,
	AnimatedSidebarGroupLabel,
	AnimatedSidebarHeader,
	AnimatedSidebarInset,
	AnimatedSidebarMenu,
	AnimatedSidebarMenuButton,
	AnimatedSidebarMenuItem,
	AnimatedSidebarProvider,
	AnimatedSidebarRail,
	AnimatedSidebarTrigger,
} from "./animated-sidebar";
import type { DashboardShellProps } from "./dashboard-shell-props";

const navigation = getNavigationItemsForReact();
const groupedNavigation = navigationSections
	.map((section) => ({
		section,
		items: navigation.filter((item) => item.section === section),
	}))
	.filter((group) => group.items.length > 0);

export default function DashboardShell({
	activeHref = "/dashboard",
	headerLabel,
	badges = {},
	assistant,
	account,
	onLogout,
	children,
}: DashboardShellProps) {
	const [theme, setTheme] = useState<"dark" | "light">("dark");
	const [notificationsOpen, setNotificationsOpen] = useState(false);
	const notifications = useNotifications();
	const breadcrumb = useCurrentBreadcrumb();
	const todayLabel = useTodayLabel();
	useVisualViewport();
	const activeLabel =
		headerLabel ??
		navigation.find((item) => item.href === activeHref)?.label ??
		"Dashboard";

	useEffect(() => {
		setTheme(
			document.documentElement.classList.contains("dark") ? "dark" : "light",
		);
	}, []);

	useEffect(() => {
		if (!notificationsOpen) return;

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") setNotificationsOpen(false);
		};

		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [notificationsOpen]);

	const toggleTheme = () => {
		const next = theme === "dark" ? "light" : "dark";
		document.documentElement.classList.toggle("dark", next === "dark");
		localStorage.setItem("theme", next);
		setTheme(next);
	};

	return (
		<AnimatedSidebarProvider className="min-h-svh">
			<AnimatedSidebar
				ariaLabel="Navegación principal"
				collapsible="icon"
				hoverExpand
				className="min-h-0"
				panelClassName="aether-sidebar h-svh"
			>
				<AnimatedSidebarHeader className="p-3 pb-2">
					<div className="flex min-h-11 items-center gap-3 overflow-hidden px-2">
						<img
							src="/assets/logo.png"
							alt=""
							className="size-7 shrink-0 rounded-lg object-contain"
						/>
						<span className="truncate text-sm font-semibold text-foreground group-data-[state=collapsed]/sidebar:hidden">
							Alsa Medic
						</span>
						<AnimatedSidebarClose className="ml-auto text-muted-foreground hover:bg-muted md:hidden">
							<X aria-hidden="true" className="size-4" />
						</AnimatedSidebarClose>
					</div>
				</AnimatedSidebarHeader>

				<AnimatedSidebarContent className="px-2 pt-1">
					{groupedNavigation.map(({ section, items }) => (
						<AnimatedSidebarGroup key={section}>
							<AnimatedSidebarGroupLabel>{section}</AnimatedSidebarGroupLabel>
							<AnimatedSidebarGroupContent>
								<AnimatedSidebarMenu>
									{items.map(({ href, label, Icon }) => (
										<AnimatedSidebarMenuItem key={label}>
											<AnimatedSidebarMenuButton
												href={href}
												isActive={activeHref === href}
												icon={<Icon className="size-4" />}
												badge={badges[href]}
											>
												{label}
											</AnimatedSidebarMenuButton>
										</AnimatedSidebarMenuItem>
									))}
								</AnimatedSidebarMenu>
							</AnimatedSidebarGroupContent>
						</AnimatedSidebarGroup>
					))}
				</AnimatedSidebarContent>

				<AnimatedSidebarFooter className="gap-3 border-none p-3">
					<div className="flex min-h-11 w-full items-center gap-3 overflow-hidden rounded-xl p-1">
						<BlobatarAvatar name={account?.email ?? "admin@alsamedic.com"} size={36} />
						<span className="min-w-0 flex-1 group-data-[state=collapsed]/sidebar:hidden">
							<span className="block truncate text-sm font-medium text-foreground">
								{account?.name ?? "Administrador"}
							</span>
							<span className="block truncate text-xs text-muted-foreground">
								{account?.email ?? ""}
							</span>
						</span>
						{onLogout && (
							<button
								type="button"
								onClick={onLogout}
								aria-label="Cerrar sesión"
								title="Cerrar sesión"
								className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring group-data-[state=collapsed]/sidebar:hidden"
							>
								<LogOut aria-hidden="true" className="size-4" />
							</button>
						)}
					</div>
				</AnimatedSidebarFooter>

				<AnimatedSidebarRail />
			</AnimatedSidebar>

			<AnimatedSidebarInset>
				<header aria-label={activeLabel} className="aether-header flex h-14 shrink-0 items-center gap-3 px-4">
					<AnimatedSidebarTrigger className="text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
						<PanelLeft aria-hidden="true" className="size-4" />
					</AnimatedSidebarTrigger>
					<div className="h-5 w-px bg-border" />
					{breadcrumb ? (
						<nav
							aria-label="Ruta"
							className="flex min-w-0 items-center gap-2 text-sm font-medium"
						>
							<a
								href={breadcrumb.parentHref}
								className="shrink-0 text-muted-foreground hover:text-foreground"
							>
								{breadcrumb.parentLabel}
							</a>
							<span aria-hidden="true" className="text-muted-foreground">
								/
							</span>
							<span aria-current="page" className="truncate text-foreground">
								{breadcrumb.current}
							</span>
						</nav>
					) : (
						// El título de la página ya va en la vista; aquí solo la fecha.
						<p className="min-h-5 text-sm font-medium text-muted-foreground">
							{todayLabel}
						</p>
					)}
					<div className="ml-auto flex items-center gap-1">
						<button
							type="button"
							onClick={() => setNotificationsOpen((open) => !open)}
							aria-label="Notificaciones"
							aria-expanded={notificationsOpen}
							aria-controls="notifications-panel"
							title="Notificaciones"
							className="relative inline-flex size-9 items-center justify-center rounded-lg text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
						>
							<Bell aria-hidden="true" className="size-4" />
							{notifications.unread > 0 && (
								<span
									aria-label={`${notifications.unread} sin leer`}
									className="absolute right-1 top-1 inline-flex min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-semibold leading-4 text-white"
								>
									{notifications.unread > 9 ? "9+" : notifications.unread}
								</span>
							)}
						</button>
						<a
							href="/configuracion"
							aria-label="Configuración"
							title="Configuración"
							className="inline-flex size-9 items-center justify-center rounded-lg text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
						>
							<Settings aria-hidden="true" className="size-4" />
						</a>
						<button
							type="button"
							onClick={toggleTheme}
							aria-label={
								theme === "dark"
									? "Activar modo claro"
									: "Activar modo oscuro"
							}
							title={
								theme === "dark"
									? "Activar modo claro"
									: "Activar modo oscuro"
							}
							className="inline-flex size-9 items-center justify-center rounded-lg text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
						>
							{theme === "dark" ? (
								<Sun aria-hidden="true" className="size-4" />
							) : (
								<Moon aria-hidden="true" className="size-4" />
							)}
						</button>
					</div>
				</header>

				<div className="aether-content min-h-0 flex-1 overflow-y-auto pb-28">
					{children}
				</div>
			</AnimatedSidebarInset>

			{assistant}

			<NotificationsPanel
				open={notificationsOpen}
				onClose={() => setNotificationsOpen(false)}
				notifications={notifications}
			/>
		</AnimatedSidebarProvider>
	);
}
