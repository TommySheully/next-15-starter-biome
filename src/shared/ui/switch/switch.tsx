import * as React from "react";
import * as SwitchPrimitives from "@radix-ui/react-switch";

import { cn } from "@/shared/libs/utils";
import { cva, type VariantProps } from "class-variance-authority";

export const switchVariants = cva(
	"flex-shrink-0 cursor-pointer items-center transition-colors focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-30 data-[state=checked]:bg-primary-600 data-[state=unchecked]:bg-transparence-base-30",
	{
		variants: {
			switchSize: {
				m: "w-[38px] h-[20px] p-[2px] gap-[2px] rounded-[10px]",
				l: "w-[45px] h-[24px] p-[3px] gap-[3px] rounded-[12px]",
			},
		},
		defaultVariants: {
			switchSize: "l",
		},
	},
);
export const switchThumbVariants = cva(
	"pointer-events-none flex rounded-[12px] bg-pure-white drop-shadow-switch-thumb ring-0 transition-transform",
	{
		variants: {
			switchSize: {
				m: "w-[16px] h-[16px] data-[state=checked]:translate-x-[18px]",
				l: "w-[18px] h-[18px] data-[state=checked]:translate-x-[21px]",
			},
		},
		defaultVariants: {
			switchSize: "l",
		},
	},
);
export interface SwitchProps
	extends React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root>,
		VariantProps<typeof switchVariants> {}

const Switch = React.forwardRef<
	React.ElementRef<typeof SwitchPrimitives.Root>,
	SwitchProps
>(({ switchSize, className, ...props }, ref) => (
	<SwitchPrimitives.Root
		className={cn(switchVariants({ switchSize }), className)}
		{...props}
		ref={ref}
	>
		<SwitchPrimitives.Thumb
			className={cn(switchThumbVariants({ switchSize }))}
		/>
	</SwitchPrimitives.Root>
));
Switch.displayName = SwitchPrimitives.Root.displayName;

export { Switch };
