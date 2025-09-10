import type { HTMLAttributes } from "react";
import { forwardRef } from "react";
import { cn } from "@/shared/libs/utils";
import { cva, type VariantProps } from "class-variance-authority";

const sidebarWrapperVariants = cva(
	"flex flex-col justify-center rounded-[12px] border-[1px] border-background-stroke bg-background-layer w-[82px] h-full overflow-hidden",
	{
		variants: {
			size: {
				s: "w-[68px]",
				m: "w-[82px]",
				l: "w-[82px]",
			},
		},
		defaultVariants: {
			size: "s",
		},
	},
);

interface SidebarProps
	extends HTMLAttributes<HTMLDivElement>,
		VariantProps<typeof sidebarWrapperVariants> {
	children: React.ReactNode;
}

export const SidebarWrapper = forwardRef<HTMLDivElement, SidebarProps>(
	({ children, className, size, ...rest }, ref) => {
		return (
			<div
				ref={ref}
				{...rest}
				className={cn(sidebarWrapperVariants({ size }), className)}
			>
				{children}
			</div>
		);
	},
);

SidebarWrapper.displayName = "Sidebar";
