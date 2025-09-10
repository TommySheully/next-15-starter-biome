import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { Check } from "lucide-react";

import { cn } from "@/shared/libs/utils";
import { cva, type VariantProps } from "class-variance-authority";

export const checkboxVariants = cva(
	"peer shrink-0 border-[1.5px] border-transparence-base-60 hover:border-pure-base data-[state=checked]:border-primary-600 hover:data-[state=checked]:border-primary-800 active:data-[state=checked]:border-primary-800 focus:data-[state=checked]:border-primary-800 focus-visible:outline-none disabled:opacity-30 disabled:hover:border-transparence-base-60 disabled:hover:data-[state=checked]:bg-primary-600 disabled:hover:data-[state=checked]:border-primary-600 disabled:cursor-not-allowed",
	{
		variants: {
			variant: {
				default:
					"data-[state=checked]:bg-primary-600 rounded-[3px] data-[state=checked]:text-white hover:data-[state=checked]:bg-primary-800 active:data-[state=checked]:bg-primary-800 focus:data-[state=checked]:bg-primary-800",
				rounded:
					"rounded-[10px] data-[state=checked]:border-[5px] data-[state=checked]:bg-white data-[state=checked]:text-transparent",
			},
			checkboxSize: {
				s: "h-[16px] w-[16px] [&_svg]:size-[12px]",
				m: "h-[20px] w-[20px]",
			},
		},
		compoundVariants: [
			{
				variant: "rounded",
				checkboxSize: "s",
				className: "h-[18px] w-[18px] [&_svg]:size-[8px]",
			},
		],
		defaultVariants: {
			variant: "default",
			checkboxSize: "m",
		},
	},
);
export interface CheckboxProps
	extends React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>,
		VariantProps<typeof checkboxVariants> {}

const Checkbox = React.forwardRef<
	React.ElementRef<typeof CheckboxPrimitive.Root>,
	CheckboxProps
>(({ className, variant, checkboxSize, disabled = false, ...props }, ref) => (
	<CheckboxPrimitive.Root
		ref={ref}
		disabled={disabled}
		className={cn(
			"",
			checkboxVariants({ variant, checkboxSize }),
			{
				"group-hover:data-[state=unchecked]:border-pure-base": !disabled,
			},
			className,
		)}
		{...props}
	>
		<CheckboxPrimitive.Indicator
			className={cn("flex items-center justify-center")}
		>
			<Check className="size-[16px]" />
		</CheckboxPrimitive.Indicator>
	</CheckboxPrimitive.Root>
));
Checkbox.displayName = CheckboxPrimitive.Root.displayName;

export { Checkbox };
