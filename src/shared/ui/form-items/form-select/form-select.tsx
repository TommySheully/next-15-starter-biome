"use client";

import {
	FormControl,
	FormField,
	FormItem,
	type FormItemProps,
	FormLabel,
	FormMessage,
	SelectRadix,
} from "@/shared/ui";

import {
	type SelectComponentProps,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/shared/ui/select";
import type { Control, FieldValues, Path } from "react-hook-form";
import { LoadableComponent } from "@/shared/ui/loadable-component";
import { Skeleton } from "@/shared/ui/skeleton";
import { Fragment } from "react";

export interface FormSelectProps<FormValues extends FieldValues>
	extends Omit<SelectComponentProps, "error" | "defaultValue" | "selectSize">,
		FormItemProps {
	control: Control<FormValues>;
	name: Path<FormValues>;
}

export const FormSelect = <T extends FieldValues>(
	props: FormSelectProps<T>,
) => {
	const {
		control,
		name,
		label,
		disabled,
		placeholder,
		options,
		hint,
		fontSize,
		isLoading = false,
		required,
		errorMessage,
		renderOptions,
		value,
		onChange,
		icon,
	} = props;
	return (
		<FormField
			control={control}
			name={name}
			textSizeVariant={fontSize}
			render={({ field, fieldState: { error } }) => {
				const isDisabled = disabled || (field.disabled ?? false);

				const finalValue = value ? value : field.value;

				return (
					<FormItem>
						{label && <FormLabel required={required}>{label}</FormLabel>}
						<SelectRadix
							onValueChange={(value) => {
								// ToDo: SelectRadix вызывает onChange при первом запуске с пустым значением, для этого проверка
								// https://github.com/radix-ui/primitives/issues/3135 - пока что они это не решили
								if (value) {
									onChange ? onChange(value) : field.onChange(value);
								}
							}}
							defaultValue={finalValue}
							value={finalValue}
							disabled={isDisabled}
						>
							<FormControl>
								<SelectTrigger
									error={error}
									value={finalValue}
									disabled={isDisabled}
									selectSize={fontSize}
									icon={icon}
								>
									<SelectValue placeholder={placeholder} />
								</SelectTrigger>
							</FormControl>
							<SelectContent defaultValue={finalValue}>
								<LoadableComponent
									render={
										<>
											{options?.map((selectOption) => (
												<Fragment key={selectOption.value}>
													{renderOptions?.({ option: selectOption })}
													{!renderOptions && (
														<SelectItem
															value={selectOption?.value?.toString() || ""}
															selectSize={fontSize}
														>
															{selectOption?.label}
														</SelectItem>
													)}
												</Fragment>
											))}
										</>
									}
									isLoading={isLoading}
									skeleton={<Skeleton className="h-[100px] w-full" />}
								/>
							</SelectContent>
						</SelectRadix>
						<FormMessage errorMessage={errorMessage}>{hint}</FormMessage>
					</FormItem>
				);
			}}
		/>
	);
};
