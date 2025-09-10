"use client";

import { cva } from "class-variance-authority";

import type { VariantProps } from "class-variance-authority";
import type { Control, FieldValues, Path } from "react-hook-form";
import {
	FormControl,
	FormField,
	FormItem,
	type FormItemProps,
	FormLabel,
} from "@/shared/ui/form";
import { Checkbox, type CheckboxProps } from "@/shared/ui/checkbox";
import { cn } from "@/shared/libs";

const checkboxVariants = cva("text-transparence-base-60 cursor-pointer", {
	variants: {
		checkboxSize: {
			s: "regular-m",
			m: "regular-base",
		},
	},
	defaultVariants: {
		checkboxSize: "m",
	},
});

type CheckboxVariants = "default" | "rounded";

export interface FormCheckboxProps<FormValues extends FieldValues>
	extends CheckboxProps,
		VariantProps<typeof checkboxVariants>,
		FormItemProps {
	control: Control<FormValues>;
	name: Path<FormValues>;
	variant?: CheckboxVariants;
}

export const FormCheckbox = <T extends FieldValues>({
	control,
	name,
	label,
	disabled,
	className,
	variant = "default",
	checkboxSize,
	required,
}: FormCheckboxProps<T>) => {
	return (
		<FormField
			control={control}
			name={name}
			render={({ field }) => (
				<FormItem className={className}>
					<div className="group items-center flex">
						<FormControl>
							<Checkbox
								checked={field.value}
								onCheckedChange={field.onChange}
								disabled={disabled}
								variant={variant}
								checkboxSize={checkboxSize}
							/>
						</FormControl>
						{label && (
							<div className="leading-none">
								<FormLabel
									required={required}
									className={cn(
										checkboxVariants({ checkboxSize }),
										{
											"text-pure-base": field.value,
											"opacity-40 cursor-not-allowed": disabled,
											"group-hover:text-pure-base": !disabled,
										},
										"before:w-4 relative before:absolute before:left-0 before:h-full ps-3",
									)}
								>
									{label}
								</FormLabel>
							</div>
						)}
					</div>
				</FormItem>
			)}
		/>
	);
};
