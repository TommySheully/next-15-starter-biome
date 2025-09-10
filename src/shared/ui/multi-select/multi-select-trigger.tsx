"use client";

import { cn } from "@/shared/libs";
import {
	type Option,
	type UseMultiSelectReturnType,
	type MultiSelectProps,
	IsOpenButton,
} from "@/shared/ui/multi-select";
import { Chip } from "@/shared/ui/chip";

import { type VariantProps, cva } from "class-variance-authority";
import type { ReactNode } from "react";
import React from "react";

export const multiSelectVariants = cva(
	"flex items-center gap-2 overflow-x-hidden box-border w-full justify-between border-[1px] border-transparence-base-20 hover:bg-transparence-base-5 text-transparence-base-60 placeholder:text-transparence-base-60 focus-visible:outline-none disabled:text-transparence-base-30",
	{
		variants: {
			size: {
				s: "regular-m gap-m rounded-sx p-[5px] pr-[12px]",
				m: "regular-m gap-s rounded-sm p-[7px] pr-[14px]",
				l: "regular-base gap-sl rounded-sl p-[9px] pr-[16px]",
			},
			displayVariaant: {
				all: "",
				limit: "",
			},
		},
		compoundVariants: [
			// one - size
			{
				displayVariaant: "limit",
				size: "s",
				class: "h-[36px]",
			},
			{
				displayVariaant: "limit",
				size: "m",
				class: "h-[44px] ",
			},
			{
				displayVariaant: "limit",
				size: "l",
				class: "h-[52px]",
			},

			// all - size
			{
				displayVariaant: "all",
				size: "s",
				class: "min-h-[36px]",
			},
			{
				displayVariaant: "all",
				size: "m",
				class: "min-h-[44px]",
			},
			{
				displayVariaant: "all",
				size: "l",
				class: "min-h-[52px]",
			},
		],
		defaultVariants: {
			size: "l",
			displayVariaant: "all",
		},
	},
);

const wrapperVariants = cva("text-pure-base", {
	variants: {
		size: {
			s: "gap-[3px]",
			m: "gap-[4px]",
			l: "gap-[4px]",
		},
	},
	defaultVariants: {
		size: "l",
	},
});

type MultiSelectTriggerProps = VariantProps<typeof multiSelectVariants> & {
	multi: boolean;

	isPopoverOpen: boolean;
	onTogglePopover: () => void;

	selectedOptions: Option[];

	placeholder?: string;
	renderLabel?: ({ option }: { option?: Option }) => ReactNode;
} & Pick<
		UseMultiSelectReturnType,
		| "selectedValues"
		| "limitTagsCount"
		| "handleRemoveTagsWithLimit"
		| "setLimitTagsCount"
		| "handleRemoveOption"
	> &
	Pick<
		MultiSelectProps,
		"onBlur" | "disabled" | "limitTags" | "error" | "className"
	>;

export const MultiSelectTrigger = React.forwardRef<
	HTMLButtonElement,
	MultiSelectTriggerProps
>(
	(
		{
			disabled,
			limitTags,
			size,
			selectedOptions,
			handleRemoveTagsWithLimit,
			setLimitTagsCount,
			onTogglePopover,
			isPopoverOpen,
			handleRemoveOption,
			limitTagsCount,
			placeholder,
			renderLabel,
			multi,
			selectedValues,
			onBlur,
			error,
			className,
			displayVariaant = "all",
			...rest
		},
		ref,
	) => {
		const selectedValuesSize = selectedValues?.size;
		const hasValues = Boolean(selectedValuesSize);

		const showAll = displayVariaant === "all";

		return (
			<button
				disabled={disabled}
				onClick={onTogglePopover}
				ref={ref}
				className={cn(
					multiSelectVariants({ size, displayVariaant }),
					"disabled:text-transparence-base-30 disabled:border-transparence-base-10 disabled:placeholder:text-transparence-base-30 disabled:hover:bg-transparent",
					{
						"border-transparence-base-40 text-pure-base hover:bg-transparent":
							hasValues,
						"border border-pure-red text-pure-base": error,
					},
					className?.triggerButton,
				)}
				onBlur={(event) => !isPopoverOpen && onBlur?.(event)}
				{...rest}
			>
				<div
					className={cn(
						"flex flex-row flex-wrap items-center w-full flex-1 overflow-auto max-h-[200px]",
						wrapperVariants({ size }),
						className?.triggerContent,
					)}
				>
					{/*  placeholder */}
					{placeholder && !hasValues && (
						<span className="text-transparence-base-60">{placeholder}</span>
					)}

					{/*  values */}
					{hasValues &&
						(showAll
							? selectedOptions.map((item) => (
									<Chip
										key={item.value}
										tag={item}
										size={size}
										renderLabel={renderLabel}
										onClick={handleRemoveOption}
									/>
								))
							: selectedOptions
									.slice(0, 1)
									.map((item) => (
										<Chip
											key={item.value}
											tag={item}
											size={size}
											renderLabel={renderLabel}
											onClick={handleRemoveOption}
										/>
									)))}

					{selectedValuesSize > 1 && !showAll && (
						<Chip
							renderLabel={`... ${selectedValuesSize}`}
							size={size}
							onClick={handleRemoveOption}
						/>
					)}
				</div>

				<IsOpenButton
					onClick={onTogglePopover}
					hasValues={hasValues}
					isOpened={isPopoverOpen}
					size={size}
				/>
			</button>
		);
	},
);

MultiSelectTrigger.displayName = "MultiSelectTrigger";
