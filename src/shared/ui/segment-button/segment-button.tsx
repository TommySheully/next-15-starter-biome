import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/shared/libs/utils";
import * as React from "react";

const segmentButtonVariant = cva(
	"rounded-[43px] text-transparence-base-60 grow border border-transparent",
	{
		variants: {
			size: {
				s: "h-[34px] px-[14px] px-[10px] regular-m",
				l: "h-[44px] px-[20px] py-[12px] regular-base",
			},
			active: {
				true: "text-pure-base border border-transparence-primary-10 dark:border-transparence-base-10 bg-transparence-primary-15 bg-opacity-80 dark:bg-menu-btn-radial",
				false:
					"hover:border-transparence-base-10 hover:bg-transparence-base-10",
			},
		},
		defaultVariants: {
			size: "l",
			active: false,
		},
	},
);

export type SegmentButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
	VariantProps<typeof segmentButtonVariant> & {
		disabled?: boolean;
		label: string;
	};

export const SegmentButton = React.forwardRef<
	HTMLButtonElement,
	SegmentButtonProps
>(({ label, size, active, disabled, ...props }, ref) => {
	return (
		<button
			ref={ref}
			className={`${cn(segmentButtonVariant({ size, active }), {
				"pointer-events-none": disabled,
			})} ${"dark:bg-transparent"}`}
			{...props}
		>
			{label}
		</button>
	);
});
