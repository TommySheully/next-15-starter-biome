import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ReactElement } from "react";

import { cn } from "@/shared/libs/utils";

const pseudoElementVariants = cva("", {
	variants: {
		variant: {
			active:
				"absolute inset-[-1px] pointer-events-none dark:shadow-white-inset-menu-button z-1 shadow-none",
			default: "hidden",
		},
		size: {
			s: "rounded-[3px]",
			m: "rounded-[3px]",
			l: "rounded-[6px]",
		},
	},
	defaultVariants: {
		variant: "default",
		size: "l",
	},
});

export const menuButtonVariants = cva(
	"inline-flex items-center border-[1px] justify-center whitespace-nowrap  box-border  font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-30 shrink-0",
	{
		variants: {
			variant: {
				default:
					"bg-transparent border-transparent hover:bg-transparence-base-5 text-pure-base hover:border-transparence-base-5",
				active:
					"bg-transparence-primary-15 relative text-pure-white border-transparence-primary-10  dark:border-transparence-base-5 dark:shadow-dark-buttons-shadow  dark:bg-menu-btn-gradient dark:bg-[size:auto_200%]",
			},
			size: {
				s: "h-[36px] w-[36px] rounded-[3px]",
				m: "h-[40px] w-[40px] rounded-[3px]",
				l: "h-[44px] w-[44px] rounded-[6px]",
			},
		},
		defaultVariants: {
			variant: "default",
			size: "l",
		},
	},
);

const iconVariants = cva(
	"flex items-center shrink-0 [&_svg]:h-full [&_svg]:w-full",
	{
		variants: {
			variant: {
				active: "",
				default: "",
			},
			size: {
				s: "max-h-[24px] w-[24px]",
				m: "max-h-[24px] w-[24px]",
				l: "max-h-[24px] w-[24px]",
			},
		},
		defaultVariants: {
			variant: "default",
			size: "l",
		},
	},
);

export interface MenuButtonProps
	extends React.ButtonHTMLAttributes<HTMLButtonElement>,
		VariantProps<typeof menuButtonVariants> {
	asChild?: boolean;
	children: ReactElement<SVGSVGElement>;
	activeIcon: ReactElement<SVGSVGElement>;
}

const MenuButton = React.forwardRef<HTMLButtonElement, MenuButtonProps>(
	(
		{
			className,
			variant,
			size,
			asChild = false,
			children,
			activeIcon,
			...props
		},
		ref,
	) => {
		const Comp = asChild ? Slot : "button";

		return (
			<Comp
				className={cn(menuButtonVariants({ variant, size }), className)}
				ref={ref}
				type="button"
				{...props}
			>
				<div className={cn(pseudoElementVariants({ variant, size }))} />
				<span className={cn(iconVariants({ variant, size }))}>
					{variant === "active" ? activeIcon : children}
				</span>
			</Comp>
		);
	},
);
MenuButton.displayName = "MenuButton";

export { MenuButton };
