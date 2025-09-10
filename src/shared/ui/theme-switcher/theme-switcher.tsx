import { MenuButton, type menuButtonVariants } from "@/shared/ui/menu-button";
import {
	MoonGradient,
	Moon,
	SunGradient,
	Sun,
	SystemGradient,
	System,
} from "@/shared/icons";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/shared/libs/utils";
import type { ReactElement } from "react";

export type Theme = "dark" | "light" | "system";

const themeSwitcherVariants = cva(
	"flex gap-[6px] p-[5px] w-fit box-border border border-transparence-base-10 rounded-sl bg-background-layer-bottom",
	{
		variants: {
			orientation: {
				vertical: "flex-col",
				horizontal: "flex-row-reverse",
			},
			size: {
				s: "",
				m: "",
				l: "",
			},
		},
		defaultVariants: {
			orientation: "vertical",
			size: "m",
		},
	},
);

export type ThemeSwitcherProps<T extends string = Theme> = VariantProps<
	typeof themeSwitcherVariants
> &
	VariantProps<typeof menuButtonVariants> & {
		className?: string;
		value: T;
		onClick: (value: T) => void;
		themes?: ThemeItem<T>[];
	};

type ThemeItem<T extends string = Theme> = {
	value: T;
	children: ReactElement<SVGSVGElement>;
	activeIcon: ReactElement<SVGSVGElement>;
};

export const ThemeSwitcher = <T extends string = Theme>({
	className,
	orientation,
	value,
	onClick,
	themes,
	size = "l",
}: ThemeSwitcherProps<T>) => {
	const isActive = (value?: string, comparator?: string) =>
		value === comparator ? "active" : "default";

	const defaultThemes: ThemeItem[] = [
		{
			value: "system",
			children: <System />,
			activeIcon: <SystemGradient />,
		},
		{
			value: "light",
			children: <Sun />,
			activeIcon: <SunGradient />,
		},
		{
			value: "dark",
			children: <Moon />,
			activeIcon: <MoonGradient />,
		},
	];

	const currentThemes = themes ? themes : defaultThemes;

	return (
		<span
			className={cn(themeSwitcherVariants({ orientation, size }), className)}
		>
			{currentThemes.map(({ value: itemValue, children, activeIcon }) => (
				<MenuButton
					size={size}
					key={itemValue}
					onClick={() => onClick?.(itemValue as T)}
					variant={isActive(value, itemValue)}
					activeIcon={activeIcon}
				>
					{children}
				</MenuButton>
			))}
		</span>
	);
};
