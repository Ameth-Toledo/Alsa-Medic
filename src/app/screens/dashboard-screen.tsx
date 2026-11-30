"use client";

import CommandDock from "../../features/assistant/presentation/components/command-dock";
import OverviewView from "../../features/dashboard/presentation/views/overview-view";

export default function DashboardScreen() {
	return <OverviewView commandDock={<CommandDock />} />;
}
