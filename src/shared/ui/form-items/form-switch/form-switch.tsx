"use client";

import type { VariantProps } from "class-variance-authority";
import { cva } from "class-variance-authority";
import type { Control, FieldValues, Path } from "react-hook-form";
import {
	FormControl,
	FormField,
	FormItem,
	type FormItemProps,
	FormLabel,
	Switch,
	type SwitchProps,
} from "@/shared/ui";
import { cn } from "@/shared/libs/utils";

const switchVariants = cva("text-transparence-base-60 cursor-pointer", {
	variants: {
		switchSize: {
			m: "regular-base",
			l: "regular-base",
		},
	},
	defaultVariants: {
		switchSize: "l",
	},
});

export interface FormSwitchProps<FormValues extends FieldValues>
	extends SwitchProps,
		VariantProps<typeof switchVariants>,
		FormItemProps {
	control: Control<FormValues>;
	name: Path<FormValues>;
	labelOnChecked?: string;
	labelPosition?: "left" | "right";
	containerClassName?: string;
}

type SwitchFormLabelProps = VariantProps<typeof switchVariants> & {
	required?: boolean;
	disabled?: boolean;
	isLeftLabel?: boolean;
	value: boolean;
	label?: string;
};

const SwitchFormLabel = ({
	switchSize,
	label,
	required = false,
	disabled = false,
	value,
	isLeftLabel,
}: SwitchFormLabelProps) => {
	return (
		<>
			{label && (
				<div className="leading-none">
					<FormLabel
						required={required}
						className={cn(
							switchVariants({ switchSize }),
							{
								"text-pure-base": value,
								"opacity-40 cursor-not-allowed": disabled,
								"group-hover:text-pure-base": !disabled,
							},
							"before:w-4 relative before:absolute before:right-0 before:h-full",
							!isLeftLabel && "ps-3 before:w-4",
							isLeftLabel && "pe-3 after:w-4",
						)}
					>
						{label}
					</FormLabel>
				</div>
			)}
		</>
	);
};

export const FormSwitch = <T extends FieldValues>({
	control,
	name,
	label = "",
	disabled,
	className,
	switchSize,
	required,
	labelPosition = "right",
	labelOnChecked,
	errorMessage,
	containerClassName,
	...rest
}: FormSwitchProps<T>) => {
	return (
		<FormField
			control={control}
			name={name}
			textSizeVariant={switchSize}
			render={({ field }) => {
				const isChecked = field.value && Boolean(labelOnChecked);
				const isLeftLabel = labelPosition === "left";
				const currentLabel = isChecked ? labelOnChecked : label;
				const isDisabled = disabled || (field.disabled ?? false);
				return (
					<FormItem className={className}>
						<div
							className={cn(
								"group items-center w-max justify-between flex relative",
								containerClassName,
							)}
						>
							{isLeftLabel && (
								<SwitchFormLabel
									switchSize={switchSize}
									label={currentLabel}
									disabled={isDisabled}
									value={field.value}
									required={required}
									isLeftLabel={isLeftLabel}
								/>
							)}
							<FormControl>
								<Switch
									{...rest}
									switchSize={switchSize}
									checked={field.value}
									onCheckedChange={field.onChange}
									disabled={isDisabled}
								/>
							</FormControl>
							{!isLeftLabel && (
								<SwitchFormLabel
									switchSize={switchSize}
									label={currentLabel}
									disabled={isDisabled}
									value={field.value}
									required={required}
									isLeftLabel={isLeftLabel}
								/>
							)}
						</div>
					</FormItem>
				);
			}}
		/>
	);
};
