import * as React from "react";

import { cn } from "@/shared/libs/utils";
import { cva, type VariantProps } from "class-variance-authority";
import type { FieldError } from "react-hook-form";

const textareaVariants = cva(
	"flex w-full bg-transparent border border-transparence-base-20 text-transparence-base-60 placeholder:text-transparence-base-60 disabled:text-transparence-base-30 disabled:border-transparence-base-10 focus-visible:outline-none caret-custom-caret disabled:pointer-events-none",
	{
		variants: {
			textareaSize: {
				s: "min-h-[70px] py-[9px] px-[12px] gap-[12px] rounded-sx regular-m",
				m: "min-h-[80px] py-[13px] px-[14px] gap-[14px] rounded-sm regular-m",
				l: "min-h-[92px] p-[16px] gap-[16px] rounded-sl regular-base",
			},
		},
		defaultVariants: {
			textareaSize: "l",
		},
	},
);

export interface TextAreaProps
	extends React.ComponentProps<"textarea">,
		VariantProps<typeof textareaVariants> {
	error?: FieldError;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(
	({ className, textareaSize, error, value, ...props }, ref) => {
		return (
			<textarea
				className={cn(
					"",
					textareaVariants({ textareaSize }),
					{
						"border-transparence-base-40 text-pure-base bg-transparence-base-5":
							value,
						"border-pure-red text-pure-base": error,
						"hover:bg-transparence-base-5  hover:placeholder:text-transparence-base-60 focus-visible:border-b-[2px] focus-visible:bg-transparence-base-10 focus-visible:border-transparent focus-visible:border-b-pure-blue":
							!error,
					},
					className,
				)}
				ref={ref}
				value={value}
				{...props}
			/>
		);
	},
);
Textarea.displayName = "Textarea";

export { Textarea };
