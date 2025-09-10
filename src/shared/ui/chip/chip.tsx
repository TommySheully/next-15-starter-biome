import { cva } from "class-variance-authority";
import { cn } from "@/shared/libs/utils";
import { isString } from "@/shared/guards";
import type { Option } from "@/shared/types";
import type { ReactNode } from "react";

type ChipSize = "s" | "m" | "l" | null;

export const chipVariants = cva(
	"inline-flex items-center text-pure-white bg-secondary-600 truncate",
	{
		variants: {
			size: {
				s: "h-[26px] px-[6px] py-[5px] gap-[5px] regular-s rounded-sx",
				m: "h-[30px] px-[8px] py-[6px] gap-[6px] regular-m rounded-sx",
				l: "h-[34px] px-[10px] py-[8px] gap-sx regular-m rounded-sm",
			},
		},
		defaultVariants: {
			size: "l",
		},
	},
);

const paddingWithIconVariants = cva("", {
	variants: {
		size: {
			s: "pl-[5px]",
			m: "pr-[6px]",
			l: "pr-[8px]",
		},
	},
	defaultVariants: {
		size: "l",
	},
});

const iconVariants = cva("", {
	variants: {
		size: {
			s: "h-[14px] w-[14px]",
			m: "h-[18px] w-[18px]",
			l: "h-[18px] w-[18px]",
		},
	},
	defaultVariants: {
		size: "l",
	},
});

export type ChipProps = {
	tag?: Option;
	renderLabel?: (({ option }: { option?: Option }) => ReactNode) | string;
	renderIcon?: (props: { className: string }) => ReactNode;
	onClick?: (option?: Option) => void;
	size?: ChipSize;
	disabled?: boolean;
};

export const Chip = ({
	tag,
	onClick,
	size,
	renderLabel,
	disabled,
	renderIcon,
}: ChipProps) => {
	if (!tag && !renderLabel) return null;

	const label = isString(renderLabel)
		? renderLabel
		: renderLabel?.({ option: tag });

	return (
		<span
			key={tag?.value}
			className={cn(
				chipVariants({
					size,
				}),
				renderIcon &&
					paddingWithIconVariants({
						size,
					}),
				{
					"opacity-30 bg-secondary-600 cursor-not-allowed": disabled,
					"hover:bg-secondary-500 active:bg-secondary-700 cursor-pointer":
						!disabled,
				},
			)}
			title={isString(tag?.label) ? tag?.label : ""}
		>
			<span className="truncate">{label ? label : tag?.label}</span>
			{renderIcon && (
				<button
					type="button"
					className="disabled:cursor-not-allowed"
					onClick={(e) => {
						e.stopPropagation();
						onClick?.(tag);
					}}
					disabled={disabled}
				>
					{renderIcon({ className: iconVariants({ size }) })}
				</button>
			)}
		</span>
	);
};
