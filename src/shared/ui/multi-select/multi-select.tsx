"use client";

import * as React from "react";
import {
	type ButtonHTMLAttributes,
	type ReactNode,
	useCallback,
	useState,
} from "react";

import { cn } from "@/shared/libs";
import { Command, CommandGroup, CommandList } from "@/shared/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/shared/ui/popover";

import { cva, type VariantProps } from "class-variance-authority";
import type { Option } from "@/shared/ui/multi-select/type";
import { SearchInput } from "./ui";
import {
	MultiSelectTrigger,
	type multiSelectVariants,
	OptionItem,
	useMultiSelect,
} from "@/shared/ui/multi-select";
import type { FieldError } from "react-hook-form";
import { LoadableComponent } from "@/shared/ui/loadable-component";
import { Skeleton } from "@/shared/ui/skeleton";
import { useDebouncedCallback } from "@/shared/hooks/use-debounce-callback";
import { VirtualizedMultiOptionsList } from "./variants/virtualized-list";
import { useTranslations } from "next-intl";

export const multiSelectContentVariants = cva(
	"outline-none overflow-hidden rounded-s bg-background-modal border backdrop-blur-[200px] border-background-stroke p-0 max-h-[calc(var(--radix-popper-available-height)-5px)] w-[--radix-popover-trigger-width]",
	{
		variants: {
			size: {
				s: "py-[4px] regular-m rounded-sx",
				m: "py-[6px] regular-m rounded-sm",
				l: "py-[8px] regular-base rounded-sl",
			},
		},
		defaultVariants: {
			size: "l",
		},
	},
);

export type RenderOptionProps = {
	option: Option;
	selected: boolean;
	handleAddOption: (option: Option) => void;
	handleRemoveOption: (option?: Option) => void;
	isFiltered: boolean;
};

export type ActionOptions = {
	handleClear: () => void;
};

export type MultiSelectButtonProps = Omit<
	ButtonHTMLAttributes<HTMLButtonElement>,
	"onChange" | "options" | "defaultValue" | "className"
>;

export interface MultiSelectProps
	extends VariantProps<typeof multiSelectVariants>,
		MultiSelectButtonProps {
	options?: Option[];
	values?: Option[] | null;
	multi?: boolean;
	onChange: (options: Option[]) => void;
	disabled?: boolean;
	checkboxVariant?: "rounded" | "default" | null;
	limitTags?: number;
	placeholder?: string;
	defaultOpened?: boolean;
	isLoading?: boolean;
	error?: FieldError;
	renderOption?: (props: RenderOptionProps) => ReactNode;
	isModal?: boolean;
	actions?: ({ handleClear }: ActionOptions) => ReactNode;
	renderLabel?: ({ option }: { option?: Option }) => ReactNode;
	onSearchInputChange?: (value: string) => void;
	onBlur?: (event: React.FocusEvent<HTMLButtonElement, Element>) => void;
	defaultIsCollapsed?: boolean;
	/**
	 * Включает виртуализацию списка опций.
	 *
	 * Виртуализация применяется только если количество элементов в списке превышает 20.
	 * При использовании виртуализации вложенные деревья опций (`tree view`) не поддерживаются.
	 *
	 * @default false
	 */
	isVirtualized?: boolean;
	className?: {
		triggerButton?: string;
		triggerContent?: string;
	};
	side?: "top" | "right" | "bottom" | "left";
}

export const MultiSelect = React.forwardRef<
	HTMLButtonElement,
	MultiSelectProps
>(
	(
		{
			options = [],
			values,
			onChange,
			disabled,
			size,
			checkboxVariant,
			limitTags = 5,
			placeholder,
			error,
			multi = true,
			renderOption,
			isLoading = false,
			defaultOpened = false,
			isModal = true,
			renderLabel,
			actions,
			onBlur,
			onSearchInputChange,
			className,
			defaultIsCollapsed = false,
			isVirtualized,
			side = "bottom",
			...rest
		},
		ref,
	) => {
		const {
			handleRemoveOption,
			handleAddOption,
			selectedValues,
			handleSearchOptions,
			optionsWithSearch,
			searchValue,
			handleClear,
			...arg
		} = useMultiSelect({
			onChange,
			values,
			options,
			limitTags,
			multi,
			defaultIsCollapsed,
		});
		const [isPopoverOpen, setIsPopoverOpen] = useState(false);

		const t = useTranslations();

		const handleTogglePopover = useCallback(() => {
			setIsPopoverOpen((prev) => !prev);
		}, []);

		const debounced = useDebouncedCallback();

		return (
			<Popover
				open={isPopoverOpen}
				onOpenChange={setIsPopoverOpen}
				modal={isModal}
			>
				<PopoverTrigger disabled={disabled} asChild>
					<MultiSelectTrigger
						ref={ref}
						isPopoverOpen={isPopoverOpen}
						onTogglePopover={handleTogglePopover}
						multi={multi}
						placeholder={placeholder}
						handleRemoveOption={handleRemoveOption}
						selectedValues={selectedValues}
						limitTags={limitTags}
						size={size}
						disabled={disabled}
						onBlur={onBlur}
						{...rest}
						{...arg}
					/>
				</PopoverTrigger>
				<PopoverContent
					className={cn(multiSelectContentVariants({ size }), "p-0 pb-[8px]")}
					align="start"
					side={side}
				>
					<Command>
						<div
							className={cn(
								"border-b w-full border-background-stroke p-[14px]",
								actions && "flex flex-col gap-y-2",
							)}
						>
							<SearchInput
								className={{
									inputStyle:
										"border-[1px] border-transparence-base-5 rounded bg-transparence-base-5 text-pure-base",
								}}
								onlyInput
								onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
									debounced(() =>
										!onSearchInputChange
											? handleSearchOptions(event.target.value)
											: onSearchInputChange(event.target.value),
									)
								}
								placeholder={t("placeholder.search")}
								inputSize="s"
							/>
							{actions?.({ handleClear })}
						</div>
						<LoadableComponent
							render={
								// It max-h-[calc(var(--radix-popper-available-height)-100px)] depends scrol
								<CommandList className="max-h-[calc(var(--radix-popper-available-height)-100px)]">
									<CommandGroup>
										{isVirtualized && optionsWithSearch.length > 20 ? (
											<VirtualizedMultiOptionsList
												selectedValues={selectedValues}
												options={optionsWithSearch}
												defaultOpened={defaultOpened}
												checkboxVariant={checkboxVariant}
												size={size}
												handleAddOption={handleAddOption}
												handleRemoveOption={handleRemoveOption}
												renderLabel={renderLabel}
												multi={multi}
											/>
										) : (
											optionsWithSearch.map((option) => {
												const isSelected = selectedValues.has(option.value);
												if (renderOption)
													return renderOption?.({
														option,
														selected: isSelected,
														handleRemoveOption,
														handleAddOption,
														isFiltered: Boolean(searchValue),
													});

												return (
													<OptionItem
														key={option.value}
														multi={multi}
														defaultOpened={defaultOpened}
														option={option}
														checkboxVariant={checkboxVariant}
														size={size}
														isSelected={isSelected}
														handleAddOption={handleAddOption}
														handleRemoveOption={handleRemoveOption}
														selectedValues={selectedValues}
														renderLabel={renderLabel}
													/>
												);
											})
										)}
									</CommandGroup>
								</CommandList>
							}
							isLoading={isLoading}
							skeleton={<Skeleton className="h-[100px] w-full" />}
						/>
					</Command>
				</PopoverContent>
			</Popover>
		);
	},
);
