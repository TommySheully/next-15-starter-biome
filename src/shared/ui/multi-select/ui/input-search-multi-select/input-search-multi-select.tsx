"use client";

import { Search } from "lucide-react";
import { cn } from "@/shared/libs";
import { type VariantProps, cva } from "class-variance-authority";
import { useToggle } from "@/shared/hooks";
import React from "react";
import type { InputProps } from "@/shared/ui/input";

const searchInputVariants = cva(
	"flex w-full bg-transparent border-[1px] border-transparence-base-5 hover:border-transparence-base-20 text-pure-base placeholder:text-transparence-base-60 disabled:text-transparence-base-30 disabled:border-transparence-base-10 focus-visible:outline-none caret-custom-caret disabled:hover:bg-transparent",
	{
		variants: {
			inputSize: {
				s: "rounded-sx   h-[36px] p-4xs pl-[36px] regular-m",
				m: "rounded-sl   h-[52px] p-s pl-[52px] regular-base",
				l: "rounded-sl   h-[52px] p-s pl-[52px] regular-base",
			},
		},
		defaultVariants: {
			inputSize: "l",
		},
	},
);

const iconVariants = cva("", {
	variants: {
		inputSize: {
			s: "h-[16px] w-[16px]",
			m: "h-[28px] w-[28px]",
			l: "h-[28px] w-[28px]",
		},
	},
	defaultVariants: {
		inputSize: "l",
	},
});

const buttonVariants = cva(
	"z-[100] text-transparence-base-60 box-border flex items-center justify-center shrink-0 disabled:text-transparence-base-30",
	{
		variants: {
			inputSize: {
				s: "h-[36px] w-[36px] rounded-sx p-[8px]",
				l: "h-[52px] w-[52px] rounded-sl p-xs",
				m: "h-[52px] w-[52px] rounded-sl p-xs",
			},
			state: {
				active:
					"border-[1px] border-transparent absolute top-1/2 transform -translate-y-1/2",
				close:
					"border border-transparence-base-5 hover:border-transparence-base-20 disabled:border-transparence-base-10",
			},
		},
		defaultVariants: {
			inputSize: "l",
			state: "close",
		},
	},
);

const searchConteinerVariants = cva("relative", {
	variants: {
		inputSize: {
			s: "gap-sm",
			m: "gap-m",
			l: "gap-m",
		},
	},
	defaultVariants: {
		inputSize: "l",
	},
});

type ToogleButtonProps = VariantProps<typeof buttonVariants> & {
	value?: string | number | readonly string[];
	onClick?: () => void;
	isActive: boolean;
	onlyInput?: boolean;
	disabled?: boolean;
	className?: string;
};

const ToogleButton = ({
	className,
	inputSize,
	value,
	onClick,
	isActive,
	state,
	disabled = false,
	onlyInput = false,
}: ToogleButtonProps) => {
	return (
		<button
			type="button"
			disabled={disabled}
			className={cn(
				buttonVariants({ inputSize, state }),
				{
					"text-pure-base": value,
					"border-[1px] border-transparence-base-60 text-pure-base bg-transparence-base-10 hover:bg-transparence-base-10 hover:border-transparence-base-60":
						value && !isActive,
					"cursor-default": onlyInput,
				},
				className,
			)}
			onClick={onClick}
		>
			<Search className={iconVariants({ inputSize })} />
		</button>
	);
};

export type SearchInputProps = Omit<InputProps, "className"> &
	VariantProps<typeof searchInputVariants> & {
		onlyInput?: boolean;
		className?: {
			containerStyle?: string;
			inputStyle?: string;
			buttonStyle?: string;
		};
	};

const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
	(
		{ inputSize, onlyInput = false, className, type, value, error, ...props },
		ref,
	) => {
		const { isVisible, toggleIsVisible } = useToggle(false);

		const inputRender = (
			<input
				type={type}
				className={cn(
					searchInputVariants({ inputSize }),
					{
						"border-[1px] border-transparence-base-60 text-pure-base bg-transparence-base-10 hover:bg-transparence-base-10 hover:border-transparence-base-60":
							value,
						"border border-pure-red text-pure-base": error,
					},
					className?.inputStyle,
				)}
				ref={ref}
				value={value}
				{...props}
			/>
		);

		if (onlyInput) {
			return (
				<div
					className={cn(
						searchConteinerVariants({ inputSize }),
						className?.containerStyle,
					)}
				>
					<ToogleButton
						className={className?.buttonStyle}
						onlyInput={onlyInput}
						isActive
						inputSize={inputSize}
						value={value}
						state="active"
						disabled={props.disabled}
					/>
					{inputRender}
				</div>
			);
		}

		return isVisible ? (
			<div className={searchConteinerVariants({ inputSize })}>
				<ToogleButton
					className={className?.buttonStyle}
					isActive={isVisible}
					onClick={toggleIsVisible}
					inputSize={inputSize}
					value={value}
					state="active"
					disabled={props.disabled}
				/>
				{inputRender}
			</div>
		) : (
			<ToogleButton
				className={className?.buttonStyle}
				state="close"
				isActive={isVisible}
				onClick={toggleIsVisible}
				inputSize={inputSize}
				value={value}
				disabled={props.disabled}
			/>
		);
	},
);

SearchInput.displayName = "SearchInput";

export { SearchInput };
