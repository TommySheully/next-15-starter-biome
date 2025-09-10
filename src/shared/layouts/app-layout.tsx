"use client";

import { useState } from "react";
import { SidebarWrapper, MainMenu } from "@/shared/ui/sidebar";
import { navigationConfig } from "@/shared/constants/navigation-config";

interface AppLayoutProps {
	children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
	const [currentPath, setCurrentPath] = useState("/");

	// Функция для навигации (в реальном приложении это будет useRouter)
	const handleNavigate = (path: string) => {
		setCurrentPath(path);
		console.log("Navigating to:", path);
	};

	return (
		<div className="flex h-screen">
			{/* Sidebar */}
			<SidebarWrapper size="m" className="h-full">
				<MainMenu
					config={navigationConfig}
					pathname={currentPath}
					navigate={handleNavigate}
					size="m"
				/>
			</SidebarWrapper>

			{/* Main Content */}
			<div className="flex-1 overflow-auto">{children}</div>
		</div>
	);
}
