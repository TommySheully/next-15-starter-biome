"use client";

import { cn } from "@/shared/libs";
import { CaretDown } from "@/shared/icons";

import { type VariantProps, cva } from "class-variance-authority";

const iconVariants = cva("", {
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
});

type IsOpenButtonProps = VariantProps<typeof iconVariants> & {
	hasValues: boolean;
	isOpened: boolean;
	onClick: () => void;
	className?: string;
};

export const IsOpenButton = ({
	onClick,
	size,
	hasValues,
	isOpened,
	className,
}: IsOpenButtonProps) => (
	<div
		onClick={(event) => {
			event.stopPropagation();
			onClick();
		}}
		role="presentation"
		className={cn(
			"shrink-0 self-center",
			{
				"text-pure-base": hasValues,
				"text-transparence-base-60": !hasValues,
			},

			isOpened && "rotate-180",
			iconVariants({ size }),
			className,
		)}
	>
		<CaretDown />
	</div>
);
