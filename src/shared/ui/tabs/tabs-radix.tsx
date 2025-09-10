"use client";

import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";

import { cn } from "@/shared/libs/utils";
import { cva, type VariantProps } from "class-variance-authority";

export const tabsTriggerVariants = cva(
	"text-transparence-base-60 hover:text-pure-base box-content",
	{
		variants: {
			size: {
				s: "h-[48px] uppercase-semibold-medium",
				l: "h-[68px] uppercase-semibold-base",
			},
		},
		defaultVariants: {
			size: "l",
		},
	},
);

const TabsRadix = TabsPrimitive.Root;

const TabsList = React.forwardRef<
	React.ElementRef<typeof TabsPrimitive.List>,
	React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => (
	<TabsPrimitive.List
		ref={ref}
		className={cn("w-full flex gap-[24px] overflow-x-auto", className)}
		{...props}
	/>
));
TabsList.displayName = TabsPrimitive.List.displayName;

const TabsTrigger = React.forwardRef<
	React.ElementRef<typeof TabsPrimitive.Trigger>,
	React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger> &
		VariantProps<typeof tabsTriggerVariants>
>(({ className, size, ...props }, ref) => (
	<TabsPrimitive.Trigger
		ref={ref}
		className={cn(
			"data-[state=active]:border-b-[4px] data-[state=active]:border-primary-600 data-[state=active]:text-primary-600 disabled:pointer-events-none flex-shrink-0",
			tabsTriggerVariants({ size }),
			className,
		)}
		{...props}
	/>
));
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

const TabsContent = React.forwardRef<
	React.ElementRef<typeof TabsPrimitive.Content>,
	React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
	<TabsPrimitive.Content ref={ref} className={cn("", className)} {...props} />
));
TabsContent.displayName = TabsPrimitive.Content.displayName;

export { TabsRadix, TabsList, TabsTrigger, TabsContent };
