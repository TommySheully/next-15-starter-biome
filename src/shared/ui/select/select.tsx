"use client";

import {
	SelectRadix,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "./select-radix";
import { Fragment, type ReactNode } from "react";
import { LoadableComponent } from "@/shared/ui/loadable-component";
import { Skeleton } from "@/shared/ui/skeleton";
import type { Option } from "@/shared/types";
import type { TextSizeVariants } from "@/shared/ui/form/form";
import { OptionsList, VirtualizedOptionsList } from "./variants";
import React from "react";

type RenderOptionsProps = {
	option: Option;
};

export type SelectComponentProps = {
	onChange?: (value: string) => void;
	defaultValue?: string;
	disabled?: boolean;
	placeholder?: string;
	options: Option[];
	value?: string;
	selectSize?: TextSizeVariants;
	renderOptions?: (props: RenderOptionsProps) => ReactNode;
	renderSelectedValue?: (value?: string) => ReactNode;
	isLoading?: boolean;
	triggerClassName?: string;
	icon?: React.ReactNode;
};

export type RowRenderSelectArgs = {
	option: Option;
	key: string;
	index: number;
	style?: React.CSSProperties;
};

export const Select = (props: SelectComponentProps) => {
	const {
		onChange,
		defaultValue = "",
		disabled,
		placeholder,
		options,
		value,
		selectSize,
		isLoading = false,
		renderOptions,
		triggerClassName,
		renderSelectedValue,
		icon,
	} = props;

	const needVirtualize = options.length >= 50;

	const option = React.useMemo(() => {
		return options.find((option) => option.value === value);
	}, [options, value]);

	const selectedValue = () => {
		const item = needVirtualize ? (
			<span>{option?.label ?? placeholder}</span>
		) : (
			<SelectValue placeholder={placeholder} />
		);

		return renderSelectedValue ? (
			<SelectValue asChild placeholder={placeholder}>
				{renderSelectedValue(value)}
			</SelectValue>
		) : (
			item
		);
	};

	const rowRenderer = ({ style, option, index }: RowRenderSelectArgs) => (
		<Fragment key={option.value || index}>
			{renderOptions?.({ option })}
			{!renderOptions && (
				<SelectItem
					value={option.value.toString()}
					style={{ ...style }}
					selectSize={selectSize}
				>
					{option.label}
				</SelectItem>
			)}
		</Fragment>
	);

	return (
		<SelectRadix
			onValueChange={onChange}
			defaultValue={defaultValue}
			value={value}
			disabled={disabled}
		>
			<SelectTrigger
				disabled={disabled}
				selectSize={selectSize}
				value={value}
				className={triggerClassName}
				icon={icon}
			>
				{selectedValue()}
			</SelectTrigger>
			<SelectContent selectSize={selectSize} defaultValue={defaultValue}>
				<LoadableComponent
					render={
						needVirtualize ? (
							<VirtualizedOptionsList
								rowRenderer={rowRenderer}
								options={options}
							/>
						) : (
							<OptionsList rowRenderer={rowRenderer} options={options} />
						)
					}
					isLoading={isLoading}
					skeleton={<Skeleton className="h-[100px] w-full" />}
				/>
			</SelectContent>
		</SelectRadix>
	);
};
