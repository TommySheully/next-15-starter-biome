"use client";

import { Checkbox } from "@/shared/ui/checkbox";
import { CommandItem } from "@/shared/ui/command";
import type * as React from "react";
import type { Option } from "@/shared/ui/multi-select/type";
import type { ReactNode } from "react";
import { cn } from "@/shared/libs";
import { type VariantProps, cva } from "class-variance-authority";
import type { Command as CommandPrimitive } from "cmdk";
import { AutoSizer, List } from "react-virtualized";

export const optionItemVariants = cva(
	"flex flex-row items-center gap-x-[16px] border-background-stroke border-b-[1px] last:border-none text-transparence-base-60 hover:bg-transparence-base-7",
	{
		variants: {
			size: {
				l: "regular-base p-[16px]",
				m: "regular-m px-[14px] py-[13px]",
				s: "regular-m px-[12px] py-[9px]",
			},
		},
		defaultVariants: {
			size: "l",
		},
	},
);

type RowRenderArgs = {
	key: string;
	index: number;
	style?: React.CSSProperties;
	isSelected: boolean;
	option: Option;
};

interface VirtualizedOptionsListProps
	extends React.ComponentPropsWithoutRef<typeof CommandPrimitive.Item>,
		VariantProps<typeof optionItemVariants> {
	// isSelected: boolean;
	handleRemoveOption: (item: Option) => void;
	handleAddOption: (item: Option) => void;
	selectedValues: Map<string, Option>;
	deepLevel?: number;
	checkboxVariant?: "rounded" | "default" | null;
	defaultOpened: boolean;
	multi: boolean;
	renderLabel?: ({ option }: { option?: Option }) => ReactNode;

	options: Option[];
}

export const VirtualizedMultiOptionsList = (
	props: VirtualizedOptionsListProps,
) => {
	const {
		// isSelected,
		options,
		selectedValues,
		handleAddOption,
		handleRemoveOption,
		size,
		className,
		deepLevel = 1,
		checkboxVariant = "default",
		defaultOpened,
		multi,
		renderLabel,
		...rest
	} = props;

	const rowRenderer = ({ style, isSelected, option }: RowRenderArgs) => (
		<CommandItem
			key={option.value}
			className={cn(optionItemVariants({ size }), className)}
			{...rest}
			onClick={(event) => event.preventDefault()}
			onSelect={() => {
				if (isSelected) {
					handleRemoveOption(option);
				} else {
					handleAddOption(option);
				}
			}}
			style={{ ...style }}
		>
			<Checkbox variant={multi ? "default" : "rounded"} checked={isSelected} />
			<span className={cn("flex-1 truncate", isSelected && "text-pure-base")}>
				{!renderLabel ? option?.label : renderLabel?.({ option })}
			</span>
		</CommandItem>
	);

	return (
		<div className="h-[1024px]">
			<AutoSizer>
				{({ width, height }) => {
					return (
						<List
							width={width}
							height={height}
							rowCount={options.length}
							rowHeight={52}
							rowRenderer={({ index, style }) => {
								const option = options[index];

								if (!option) return null;

								const isSelected = selectedValues.has(option.value);

								return rowRenderer({
									key: `${option.value}`,
									index,
									style: {
										...style,
										width: "100%",
									},
									isSelected,
									option,
								});
							}}
							style={{
								outline: "none",
							}}
						/>
					);
				}}
			</AutoSizer>
		</div>
	);
};
