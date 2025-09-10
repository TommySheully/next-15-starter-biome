import { Home, Settings, User, FileText, BarChart3, Bell } from "lucide-react";
import type { MenuItemConfig } from "@/shared/ui/sidebar";

export const navigationConfig: MenuItemConfig[] = [
	{
		key: "dashboard",
		link: "/",
		defaultIcon: <Home className="h-6 w-6" />,
		activeIcon: <Home className="h-6 w-6" />,
	},
	{
		key: "analytics",
		link: "/analytics",
		defaultIcon: <BarChart3 className="h-6 w-6" />,
		activeIcon: <BarChart3 className="h-6 w-6" />,
		items: [
			{
				link: "/analytics/overview",
				label: "Overview",
				icon: (props) => <BarChart3 {...props} />,
			},
			{
				link: "/analytics/reports",
				label: "Reports",
				icon: (props) => <FileText {...props} />,
			},
		],
	},
	{
		key: "documents",
		link: "/documents",
		defaultIcon: <FileText className="h-6 w-6" />,
		activeIcon: <FileText className="h-6 w-6" />,
	},
	{
		key: "notifications",
		link: "/notifications",
		defaultIcon: <Bell className="h-6 w-6" />,
		activeIcon: <Bell className="h-6 w-6" />,
	},
	{
		key: "profile",
		link: "/profile",
		defaultIcon: <User className="h-6 w-6" />,
		activeIcon: <User className="h-6 w-6" />,
	},
	{
		key: "settings",
		link: "/settings",
		defaultIcon: <Settings className="h-6 w-6" />,
		activeIcon: <Settings className="h-6 w-6" />,
		items: [
			{
				link: "/settings/general",
				label: "General",
				icon: (props) => <Settings {...props} />,
			},
			{
				link: "/settings/account",
				label: "Account",
				icon: (props) => <User {...props} />,
			},
		],
	},
];
