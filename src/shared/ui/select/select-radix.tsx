"use client";

import * as SelectPrimitive from "@radix-ui/react-select";
import { ChevronDown, ChevronUp } from "lucide-react";
import * as React from "react";
import { cn } from "@/shared/libs";
import { cva, type VariantProps } from "class-variance-authority";
import type { FieldError } from "react-hook-form";
import { CaretDown, Check } from "@/shared/icons";
import { ScrollArea } from "@/shared/ui";

const selectTriggerIconsVariants = cva(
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

const selectTriggerVariants = cva(
	"flex w-full items-center justify-between border-[1px] border-transparence-base-20 text-transparence-base-60 placeholder:text-transparence-base-60 focus-visible:outline-none",
	{
		variants: {
			selectSize: {
				s: "h-[36px] py-4xs px-xs regular-m gap-m rounded-sx",
				m: "h-[44px] py-xm px-xl regular-m gap-s rounded-sm",
				l: "h-[52px] p-[16px] regular-base gap-sl rounded-sl",
			},
		},
		defaultVariants: {
			selectSize: "l",
		},
	},
);

const SelectRadix = SelectPrimitive.Root;

const SelectGroup = SelectPrimitive.Group;

const SelectValue = SelectPrimitive.Value;

interface SelectTriggerProps
	extends React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger>,
		VariantProps<typeof selectTriggerVariants> {
	error?: FieldError;
	icon?: React.ReactNode;
}

const SelectTrigger = React.forwardRef<
	React.ElementRef<typeof SelectPrimitive.Trigger>,
	SelectTriggerProps
>(({ className, children, selectSize, error, value, icon, ...props }, ref) => (
	<SelectPrimitive.Trigger
		ref={ref}
		className={cn(
			"disabled:text-transparence-base-30 disabled:border-transparence-base-10 disabled:placeholder:text-transparence-base-30 disabled:hover:bg-transparent",
			selectTriggerVariants({ selectSize }),
			{
				"border-transparence-base-40 text-pure-base": value,
				"border border-pure-red text-pure-base": error,
			},
			className,
		)}
		{...props}
	>
		<div className={"flex items-center justify-start gap-[16px] w-full"}>
			{icon && (
				<SelectPrimitive.Icon asChild>
					<div className={cn(selectTriggerIconsVariants({ size: selectSize }))}>
						{icon}
					</div>
				</SelectPrimitive.Icon>
			)}
			{children}
		</div>
		<SelectPrimitive.Icon asChild>
			<div className={cn(selectTriggerIconsVariants({ size: selectSize }))}>
				<CaretDown />
			</div>
		</SelectPrimitive.Icon>
	</SelectPrimitive.Trigger>
));
SelectTrigger.displayName = SelectPrimitive.Trigger.displayName;

const SelectScrollUpButton = React.forwardRef<
	React.ElementRef<typeof SelectPrimitive.ScrollUpButton>,
	React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollUpButton>
>(({ className, ...props }, ref) => (
	<SelectPrimitive.ScrollUpButton
		ref={ref}
		className={cn(
			"flex cursor-default items-center justify-center py-[4px]",
			className,
		)}
		{...props}
	>
		<ChevronUp className="h-[16px] w-[16px]" />
	</SelectPrimitive.ScrollUpButton>
));
SelectScrollUpButton.displayName = SelectPrimitive.ScrollUpButton.displayName;

const SelectScrollDownButton = React.forwardRef<
	React.ElementRef<typeof SelectPrimitive.ScrollDownButton>,
	React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollDownButton>
>(({ className, ...props }, ref) => (
	<SelectPrimitive.ScrollDownButton
		ref={ref}
		className={cn(
			"flex cursor-default items-center justify-center py-[4px]",
			className,
		)}
		{...props}
	>
		<ChevronDown className="h-[16px] w-[16px]" />
	</SelectPrimitive.ScrollDownButton>
));
SelectScrollDownButton.displayName =
	SelectPrimitive.ScrollDownButton.displayName;

const selectContentVariants = cva(
	"relative z-50 max-h-[380px] overflow-hidden bg-background-modal border-[1px] backdrop-blur-[200px] border-background-stroke data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
	{
		variants: {
			selectSize: {
				s: "py-[4px] regular-m rounded-sx max-h-[260px]",
				m: "py-[6px] regular-m rounded-sm max-h-[320px]",
				l: "py-[8px] regular-base rounded-sl max-h-[380px]",
			},
		},
		defaultVariants: {
			selectSize: "l",
		},
	},
);

const SelectContent = React.forwardRef<
	React.ElementRef<typeof SelectPrimitive.Content>,
	React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content> &
		VariantProps<typeof selectContentVariants>
>(({ className, children, selectSize, position = "popper", ...props }, ref) => (
	<SelectPrimitive.Portal>
		<ScrollArea>
			<SelectPrimitive.Content
				ref={ref}
				className={cn(
					selectContentVariants({ selectSize }),
					position === "popper" &&
						"data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
					className,
				)}
				position={position}
				{...props}
			>
				<SelectPrimitive.Viewport
					className={cn(
						position === "popper" &&
							"h-[var(--radix-select-trigger-height)] min-w-[calc(var(--radix-select-trigger-width))]",
					)}
					onWheel={(event) => event.stopPropagation()}
				>
					{children}
				</SelectPrimitive.Viewport>
			</SelectPrimitive.Content>
		</ScrollArea>
	</SelectPrimitive.Portal>
));
SelectContent.displayName = SelectPrimitive.Content.displayName;

const SelectLabel = React.forwardRef<
	React.ElementRef<typeof SelectPrimitive.Label>,
	React.ComponentPropsWithoutRef<typeof SelectPrimitive.Label>
>(({ className, ...props }, ref) => (
	<SelectPrimitive.Label
		ref={ref}
		className={cn("py-1.5 pl-[32px] pr-[8px] text-sm font-semibold", className)}
		{...props}
	/>
));
SelectLabel.displayName = SelectPrimitive.Label.displayName;

const selectItemVariants = cva(
	"relative flex w-full cursor-default text-pure-base border-b border-background-stroke last:border-none hover:bg-transparence-base-5 select-none items-center outline-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
	{
		variants: {
			selectSize: {
				s: "h-[36px] py-4xs px-xs regular-m gap-m",
				m: "h-[44px] py-xm px-xl regular-m gap-s",
				l: "h-[52px] p-[16px] regular-base gap-sl",
			},
		},
		defaultVariants: {
			selectSize: "l",
		},
	},
);

const selectItemIconsVariants = cva(
	"flex items-center shrink-0 [&_svg]:h-full [&_svg]:w-full",
	{
		variants: {
			size: {
				s: "h-[18px] w-[18px]",
				m: "h-[20px] w-[20px]",
				l: "h-[24px] w-[24px]",
			},
		},
		defaultVariants: {
			size: "l",
		},
	},
);

interface SelectItemProps
	extends React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>,
		VariantProps<typeof selectItemVariants> {}

const SelectItem = React.forwardRef<
	React.ElementRef<typeof SelectPrimitive.Item>,
	SelectItemProps
>(({ className, children, selectSize, ...props }, ref) => (
	<SelectPrimitive.Item
		ref={ref}
		className={cn(selectItemVariants({ selectSize }), className)}
		{...props}
	>
		<span className="absolute right-[16px] flex h-[24px] w-[24px] items-center justify-center text-pure-green">
			<SelectPrimitive.ItemIndicator>
				<Check className={selectItemIconsVariants({ size: selectSize })} />
			</SelectPrimitive.ItemIndicator>
		</span>

		<SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
	</SelectPrimitive.Item>
));
SelectItem.displayName = SelectPrimitive.Item.displayName;

const SelectSeparator = React.forwardRef<
	React.ElementRef<typeof SelectPrimitive.Separator>,
	React.ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>
>(({ className, ...props }, ref) => (
	<SelectPrimitive.Separator
		ref={ref}
		className={cn("-mx-[4px] my-[4px] bg-muted", className)}
		{...props}
	/>
));
SelectSeparator.displayName = SelectPrimitive.Separator.displayName;

export {
	SelectRadix,
	SelectGroup,
	SelectValue,
	SelectTrigger,
	SelectContent,
	SelectLabel,
	SelectItem,
	SelectSeparator,
	SelectScrollUpButton,
	SelectScrollDownButton,
};
