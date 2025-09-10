import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/shared/libs/utils";

export type Color =
	| "primary"
	| "secondary"
	| "additional"
	| "primary-additional";

export type Size = "s" | "m" | "l" | null | undefined;
export type IconPosition = "left" | "right" | "none";
export type PseudoElementVariant = "active" | "disabled";
export type Variant =
	| "default"
	| "icon"
	| "text"
	| "link"
	| "form-icon"
	| "without-outline-icon";

const pseudoElementVariants = cva("", {
	variants: {
		size: {
			s: "rounded-sx",
			m: "rounded-sm",
			l: "rounded-sl",
		},
		active: {
			active:
				"absolute inset-[-1px] pointer-events-none shadow-white-inset z-1",
			disabled: "hidden",
		},
	},
	defaultVariants: {
		size: "l",
		active: "disabled",
	},
});

const textPaddingVariants = cva("", {
	variants: {
		size: {
			s: "py-[8px]",
			m: "py-[11px]",
			l: "py-[12px]",
		},
	},
	defaultVariants: {
		size: "l",
	},
});

const buttonVariants = cva(
	"inline-flex items-center justify-center whitespace-nowrap font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-30 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shrink-0",
	{
		variants: {
			color: {
				primary:
					"bg-primary-600 text-pure-white border-[1px] hover:bg-primary-700 active:bg-primary-800 disabled:bg-primary-600 box-border border-background-line uppercase relative",
				secondary:
					"bg-secondary-600 text-pure-white border-[1px] box-border border-transparence-base-10 hover:bg-secondary-700 active:bg-secondary-800 uppercase relative",
				additional:
					"bg-transparent text-pure-base border-[1px] border-transparence-base-10 hover:border-transparence-base-30 active:bg-transparence-base-10 uppercase active:border-transparence-base-30",
				"primary-additional":
					"bg-transparence-primary-20 text-primary-600 box-border border-[1px] border-transparent hover:border-transparence-primary-30 active:border-[1px] uppercase active:border-transparence-primary-30 active:bg-transparence-primary-30",
			},
			variant: {
				default: "",
				icon: "",
				link: "text-primary-600 hover:text-primary-700 active:text-primary-800 border-none bg-transparent hover:bg-transparent active:hover:bg-transparent disabled:bg-transparent normal-case",
				text: "border-none bg-transparent hover:bg-transparent active:hover:bg-transparent disabled:bg-transparent",
				"form-icon":
					"border-none bg-transparent hover:bg-transparent active:bg-transparent active:hover:bg-transparent disabled:bg-transparent text-transparence-base-60 hover:text-transparence-base-60",
				"without-outline-icon":
					"border-none bg-transparent hover:bg-transparent active:hover:bg-transparent disabled:bg-transparent",
			},
			size: {
				s: "rounded-sx  min-h-[36px] min-w-[36px] px-[16px] semibold-m gap-x-sx",
				m: "rounded-sm  min-h-[44px] min-w-[44px] px-[24px] semibold-base gap-x-sm",
				l: "rounded-sl  min-w-[52px] px-[30px] semibold-xl gap-x-sl",
			},
			withIcon: {
				none: "",
				left: "no-underline hover:no-underline",
				right: "no-underline hover:no-underline",
			},
		},
		compoundVariants: [
			{
				variant: ["default"],
				color: ["secondary", "primary"],
				className: "shadow-dark-buttons-shadow",
			},

			// icon padding left
			{
				variant: ["default"],
				withIcon: "left",
				size: "s",
				className: "pl-[10px] pr-[12px]",
			},
			{
				variant: ["default"],
				withIcon: "left",
				size: "m",
				className: "pl-[12px] pr-[16px]",
			},
			{
				variant: ["default"],
				withIcon: "left",
				size: "l",
				className: "pl-[16px] pr-[24px]",
			},

			// icon padding right
			{
				variant: ["default"],
				withIcon: "right",
				size: "s",
				className: "pr-[10px] pl-[12px]",
			},
			{
				variant: ["default"],
				withIcon: "right",
				size: "m",
				className: "pr-[12px] pl-[16px]",
			},
			{
				variant: ["default"],
				withIcon: "right",
				size: "l",
				className: "pr-[16px] pl-[24px]",
			},

			// icon padding children
			{
				variant: ["icon"],
				size: "s",
				className: "p-[7px] min-w-[36px]",
			},
			{
				variant: ["icon"],
				size: "m",
				className: "p-[9px] min-w-[44px]",
			},
			{
				variant: ["icon"],
				size: "l",
				className: "p-[13px] min-w-[52px]",
			},

			// without-outline-icon padding children
			{
				variant: ["without-outline-icon"],
				size: "s",
				className: "p-[8px] min-w-[36px]",
			},
			{
				variant: ["without-outline-icon"],
				size: "m",
				className: "p-[10px] min-w-[44px]",
			},
			{
				variant: ["without-outline-icon"],
				size: "l",
				className: "p-[14px] min-w-[52px]",
			},

			// form-icon padding children
			{
				variant: ["form-icon"],
				size: "s",
				className: "h-[16px] min-w-[16px] w-[16px] p-0",
			},
			{
				variant: ["form-icon"],
				size: "m",
				className: "h-[18px] min-w-[18px] w-[18px] p-0",
			},
			{
				variant: ["form-icon"],
				size: "l",
				className: "h-[20px] min-w-[20px] w-[20px] p-0",
			},

			// without-outline-icon  + colors
			{
				variant: ["without-outline-icon"],
				color: "primary",
				className:
					"text-primary-600 hover:text-primary-700 active:text-primary-800",
			},
			{
				variant: ["without-outline-icon"],
				color: "secondary",
				className:
					"text-secondary-600 hover:text-secondary-700 active:text-secondary-800",
			},

			// link
			{
				variant: ["link"],
				color: "primary",
				size: "l",
				className:
					"text-primary-600 hover:text-primary-700 active:text-primary-800 regular-l",
			},
			{
				variant: ["link"],
				color: "primary",
				size: "m",
				className:
					"text-primary-600 hover:text-primary-700 active:text-primary-800 regular-base",
			},
			{
				variant: ["link"],
				color: "primary",
				size: "s",
				className:
					"text-primary-600 hover:text-primary-700 active:text-primary-800 regular-m",
			},

			// text
			{
				variant: ["text"],
				color: "primary",
				className:
					"text-primary-600 hover:text-primary-700 active:text-primary-800 !p-0",
			},
			{
				variant: ["text"],
				color: "secondary",
				className:
					"text-secondary-600 hover:text-secondary-700 active:text-secondary-800 !p-0",
			},

			// link
			{
				variant: ["link"],
				className: "!p-0",
			},
		],
		defaultVariants: {
			variant: "default",
			color: "primary",
			size: "l",
			withIcon: "none",
		},
	},
);

const defaultButtonIconsVariants = cva(
	"flex items-center shrink-0 [&_svg]:h-full [&_svg]:w-full",
	{
		variants: {
			size: {
				s: "h-[16px] w-[16px]",
				m: "h-[20px] w-[20px]",
				l: "h-[24px] w-[24px]",
			},
		},
		defaultVariants: {
			size: "l",
		},
	},
);

const formButtonIconsVariants = cva(
	"flex items-center shrink-0 [&_svg]:h-full [&_svg]:w-full",
	{
		variants: {
			size: {
				s: "h-[16px] w-[16px]",
				m: "h-[18px] w-[18px]",
				l: "h-[20px] w-[20px]",
			},
		},
		defaultVariants: {
			size: "l",
		},
	},
);

const buttonIconsVariants = {
	default: defaultButtonIconsVariants,
	text: defaultButtonIconsVariants,
	icon: defaultButtonIconsVariants,
	"without-outline-icon": defaultButtonIconsVariants,
	"form-icon": formButtonIconsVariants,
	link: defaultButtonIconsVariants,
};

interface IconWrapperWrapper extends VariantProps<typeof buttonVariants> {
	children: React.ReactNode;
}

const IconWrapper = React.forwardRef<HTMLSpanElement, IconWrapperWrapper>(
	({ children, size, variant = "default", color, ...props }, ref) => {
		const iconSize = variant
			? buttonIconsVariants[variant]
			: buttonIconsVariants["default"];
		return (
			<span ref={ref} {...props} className={cn(iconSize?.({ size }))}>
				{children}
			</span>
		);
	},
);

export interface ButtonProps
	extends React.ButtonHTMLAttributes<HTMLButtonElement>,
		VariantProps<typeof buttonVariants> {
	asChild?: boolean;
	color?: Color;
	leftIcon?: React.ReactNode;
	rightIcon?: React.ReactNode;
	children: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
	(
		{
			className,
			variant,
			size,
			asChild = false,
			color,
			leftIcon,
			rightIcon,
			children,
			...props
		},
		ref,
	) => {
		const Comp = asChild ? Slot : "button";

		const childrenIsIcon =
			variant === "icon" ||
			variant === "without-outline-icon" ||
			variant === "form-icon";

		const getWithPseudoElement = (): PseudoElementVariant => {
			if (
				variant === "text" ||
				variant === "link" ||
				variant === "form-icon" ||
				variant === "without-outline-icon"
			) {
				return "disabled";
			}

			if (color === "primary" || color === "secondary") {
				return "active";
			}

			return "disabled";
		};

		const haveRightIcon = Boolean(rightIcon);
		const haveLeftIcon = Boolean(leftIcon);

		const getPositionIcon = (): IconPosition => {
			if (haveRightIcon) {
				return "right";
			}
			if (haveLeftIcon) {
				return "left";
			}
			return "none";
		};

		return (
			<Comp
				className={cn(
					buttonVariants({ variant, size, color, withIcon: getPositionIcon() }),
					className,
				)}
				ref={ref}
				type="button"
				{...props}
			>
				<div
					className={cn(
						pseudoElementVariants({ size, active: getWithPseudoElement() }),
					)}
				/>
				{leftIcon && (
					<IconWrapper variant={variant} size={size}>
						{leftIcon}
					</IconWrapper>
				)}
				{childrenIsIcon ? (
					<IconWrapper variant={variant} size={size}>
						{children}
					</IconWrapper>
				) : (
					<span
						className={cn(textPaddingVariants({ size }), {
							"p-0": variant === "text" || variant === "link",
						})}
					>
						{children}
					</span>
				)}
				{rightIcon && (
					<IconWrapper variant={variant} size={size}>
						{rightIcon}
					</IconWrapper>
				)}
			</Comp>
		);
	},
);
Button.displayName = "Button";

export { Button, buttonVariants };
