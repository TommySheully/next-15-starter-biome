"use client";

import { Checkbox } from "@/shared/ui";
import { CommandItem } from "@/shared/ui/command";
import type * as React from "react";
import type { Option } from "@/shared/ui/multi-select/type";
import { type ReactNode, useState } from "react";
import { IsOpenButton } from "./is-open-button";
import { cn } from "@/shared/libs";
import { type VariantProps, cva } from "class-variance-authority";
import type { Command as CommandPrimitive } from "cmdk";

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

interface OptionItemProps
	extends React.ComponentPropsWithoutRef<typeof CommandPrimitive.Item>,
		VariantProps<typeof optionItemVariants> {
	option: Option;
	isSelected: boolean;
	handleRemoveOption: (item: Option) => void;
	handleAddOption: (item: Option) => void;
	selectedValues: Map<string, Option>;
	deepLevel?: number;
	checkboxVariant?: "rounded" | "default" | null;
	defaultOpened: boolean;
	multi: boolean;
	renderLabel?: ({ option }: { option?: Option }) => ReactNode;
}

export const OptionItem = (props: OptionItemProps) => {
	const {
		isSelected,
		option,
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

	const [isOpened, setIsOpened] = useState<boolean>(defaultOpened);

	return (
		<>
			<CommandItem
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
			>
				<Checkbox
					variant={multi ? "default" : "rounded"}
					checked={isSelected}
				/>
				<span className={cn("flex-1 truncate", isSelected && "text-pure-base")}>
					{!renderLabel ? option?.label : renderLabel?.({ option })}
				</span>
				{option.items?.length && (
					<IsOpenButton
						onClick={() => setIsOpened((prevState) => !prevState)}
						hasValues={isSelected}
						isOpened={isOpened}
						size={size}
					/>
				)}
			</CommandItem>
			{isOpened &&
				option.items?.length &&
				option.items.map((option) => {
					const isSelected = selectedValues?.has(option.value);

					return (
						<OptionItem
							{...rest}
							key={option.value}
							style={{ paddingLeft: 16 + deepLevel * 36 + "px" }}
							defaultOpened={defaultOpened}
							deepLevel={deepLevel + 1}
							multi={multi}
							option={option}
							isSelected={isSelected}
							renderLabel={renderLabel}
							handleAddOption={handleAddOption}
							handleRemoveOption={handleRemoveOption}
							selectedValues={selectedValues}
						/>
					);
				})}
		</>
	);
};
