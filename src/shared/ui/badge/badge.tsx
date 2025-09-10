import { cva } from "class-variance-authority";

import { cn } from "@/shared/libs/utils";

import type { VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";

export const badgeVariants = cva(
	"py-[3px] px-1.5 w-fit rounded-[20px] bold-sm text-pure-white",
	{
		variants: {
			color: {
				error: "bg-pure-red",
				success: "bg-pure-green",
				info: "bg-pure-blue",
				secondary: "bg-transparence-base-30",
			},
		},
		defaultVariants: {
			color: "info",
		},
	},
);

export type BadgeColor = VariantProps<typeof badgeVariants>["color"];

type BadgeProps = VariantProps<typeof badgeVariants> & {
	children: ReactNode;
	className?: string;
};

export const Badge = ({ children, className, color = "info" }: BadgeProps) => {
	return (
		<div className={cn(badgeVariants({ color }), className)}>{children}</div>
	);
};
