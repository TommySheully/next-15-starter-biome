import * as React from "react";

import { cn } from "@/shared/libs/utils";
import { cva, type VariantProps } from "class-variance-authority";
import type { FieldError } from "react-hook-form";

const inputVariants = cva(
	"flex w-full bg-transparent border border-transparence-base-20 text-pure-base placeholder:text-transparence-base-60 disabled:text-transparence-base-30 disabled:border-transparence-base-10 focus-visible:outline-none caret-custom-caret disabled:hover:bg-transparent",
	{
		variants: {
			inputSize: {
				s: "rounded-sx  h-[36px] py-4xs px-xs regular-m",
				m: "rounded-sm h-[44px] py-xm px-xl regular-m",
				l: "rounded-sl  h-[52px] p-s regular-base",
			},
			iconPosition: {
				left: "",
				right: "",
				all: "",
				none: "",
			},
		},
		defaultVariants: {
			inputSize: "l",
			iconPosition: "none",
		},
		compoundVariants: [
			// left
			{
				iconPosition: ["left"],
				inputSize: "s",
				className: "pl-[40px]",
			},
			{
				iconPosition: ["left"],
				inputSize: "m",
				className: "pl-[46px]",
			},
			{
				iconPosition: ["left"],
				inputSize: "l",
				className: "pl-[52px]",
			},

			// right
			{
				iconPosition: ["right"],
				inputSize: "s",
				className: "pr-[40px]",
			},
			{
				iconPosition: ["right"],
				inputSize: "m",
				className: "pr-[46px]",
			},
			{
				iconPosition: ["right"],
				inputSize: "l",
				className: "pr-[52px]",
			},

			// all
			{
				iconPosition: ["all"],
				inputSize: "s",
				className: "pr-[40px] pl-[40px]",
			},
			{
				iconPosition: ["all"],
				inputSize: "m",
				className: "pr-[46px] pl-[46px]",
			},
			{
				iconPosition: ["all"],
				inputSize: "l",
				className: "pr-[52px] pl-[52px]",
			},
		],
	},
);

export interface InputProps
	extends React.ComponentProps<"input">,
		VariantProps<typeof inputVariants> {
	error?: FieldError;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
	(
		{ inputSize, iconPosition, className, type, value, error, ...props },
		ref,
	) => (
		<input
			type={type}
			className={cn(
				inputVariants({ inputSize, iconPosition }),
				{
					"border-[1px] border-transparence-base-40 text-pure-base bg-transparence-base-5":
						value,
					"border border-pure-red text-pure-base": error,
					"hover:bg-transparence-base-5 focus-visible:border-b-[2px] focus-visible:bg-transparence-base-10 focus-visible:border-transparent focus-visible:border-b-pure-blue":
						!error,
				},
				className,
			)}
			ref={ref}
			value={value}
			{...props}
		/>
	),
);
Input.displayName = "Input";

export { Input, inputVariants };
