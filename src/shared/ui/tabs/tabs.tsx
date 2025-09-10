"use client";

import {
	TabsContent,
	TabsList,
	TabsRadix,
	TabsTrigger,
	type tabsTriggerVariants,
} from "@/shared/ui/tabs/tabs-radix";
import { cn } from "@/shared/libs/utils";
import type { VariantProps } from "class-variance-authority";
import { type ReactNode, useCallback, useEffect, useState } from "react";

export type TabsProps = VariantProps<typeof tabsTriggerVariants> & {
	className?: {
		tabs?: string;
		header?: string;
		triggersList?: string;
		content?: string;
	};
	defaultValue?: string;
	controlledValue?: string;
	onChange?: (value: string) => void;
	onTabClick?: (value: string) => void;
	items: TabsItem[];
	forceMount?: true;
};

export type TabsItem = {
	trigger?: (isActive: boolean) => ReactNode;
	value: string;
	label: string;
	content?: (isActive: boolean, item: TabsItem) => ReactNode;
	disabled?: boolean;
	className?: string;
	actions?: ReactNode;
};

export const Tabs = ({
	className,
	forceMount,
	size,
	defaultValue,
	controlledValue,
	onChange,
	onTabClick,
	items,
}: TabsProps) => {
	const [uncontrolledValue, setUncontrolledValue] = useState<
		string | undefined
	>(defaultValue);
	const [activeTab, setActiveTab] = useState<TabsItem | null>(null);
	const value = controlledValue ?? uncontrolledValue;

	const changeTabHandler = useCallback(
		(newValue: string) => {
			if (!controlledValue) {
				setUncontrolledValue(newValue);
			}
			onTabClick?.(newValue);
		},
		[controlledValue, onTabClick],
	);

	useEffect(() => {
		const activeValue = controlledValue || uncontrolledValue;

		if (!activeValue) return;

		const tab = items.find((i) => i.value === activeValue) || null;

		setActiveTab(tab);
	}, [controlledValue, uncontrolledValue]);

	return (
		<TabsRadix
			defaultValue={defaultValue}
			value={value}
			className={cn(className?.tabs)}
			onValueChange={onChange}
		>
			<div className={cn("px-6 flex items-center gap-6", className?.header)}>
				<TabsList className={className?.triggersList}>
					{items.map(
						({ label, value: itemValue, disabled, className, trigger }) => (
							<TabsTrigger
								key={itemValue}
								size={size}
								value={itemValue}
								disabled={disabled}
								onClick={() => {
									changeTabHandler(itemValue);
								}}
								className={className}
							>
								{trigger ? trigger(itemValue === value) : label}
							</TabsTrigger>
						),
					)}
				</TabsList>

				{activeTab?.actions && (
					<div className="ml-auto flex gap-6 flex-shrink-0 self-center">
						{activeTab.actions}
					</div>
				)}
			</div>

			{items.map((item) => {
				const { value: currentValue, content } = item;
				return (
					<TabsContent
						key={currentValue}
						value={currentValue}
						forceMount={forceMount}
						className={className?.content}
					>
						{content?.(currentValue === value, item)}
					</TabsContent>
				);
			})}
		</TabsRadix>
	);
};
