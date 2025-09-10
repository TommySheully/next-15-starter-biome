import {
	FormControl,
	FormField,
	FormItem,
	type FormItemProps,
	FormLabel,
	FormMessage,
} from "@/shared/ui/form";
import {
	MultiSelect,
	type MultiSelectProps,
} from "@/shared/ui/multi-select/multi-select";
import type { Control, FieldValues, Path } from "react-hook-form";

import type { Option } from "@/shared/ui/multi-select/type";
import { useMemo } from "react";

const isStringArray = (value: unknown): value is string[] => {
	return (
		Array.isArray(value) && value.every((item) => typeof item === "string")
	);
};

export interface FormMultiSelectProps<FormValues extends FieldValues>
	extends Omit<MultiSelectProps, "error" | "values" | "onChange">,
		FormItemProps {
	control: Control<FormValues>;
	name: Path<FormValues>;
	onChange?: (options: Option[] | string[]) => void;
	returnValueFormat?: "options" | "string-array";
}

const filterOptionsByValues = (
	options: Option[],
	values: string[],
): Option[] => {
	const result: Option[] = [];

	const recursiveFilter = (opts: Option[]) => {
		opts.forEach((option) => {
			const isMatch = values.includes(option.value);

			if (isMatch) {
				result.push({ ...option });
			}

			if (option.items) {
				recursiveFilter(option.items);
			}
		});
	};

	recursiveFilter(options);

	return result;
};

export const FormMultiSelect = <T extends FieldValues>(
	props: FormMultiSelectProps<T>,
) => {
	const {
		control,
		name,
		fontSize,
		label,
		hint,
		required,
		errorMessage,
		onChange,
		returnValueFormat,
		...rest
	} = props;

	return (
		<FormField
			control={control}
			name={name}
			textSizeVariant={fontSize}
			render={({
				field: { onChange: onChangeField, ...field },
				fieldState: { error },
			}) => {
				const handlerChange = (options: Option[]) => {
					const formatValue =
						returnValueFormat === "string-array"
							? options.map((item) => item.value)
							: options;

					if (onChange) {
						onChange(formatValue);
						return;
					}
					onChangeField(formatValue);
				};

				const checkValues = useMemo(() => {
					const values = field.value;
					if (!values || !rest.options) return [];
					if (isStringArray(values))
						return filterOptionsByValues(rest.options, values);
					return values;
				}, [field.value, rest.options]);

				return (
					<FormItem>
						{label && <FormLabel required={required}>{label}</FormLabel>}
						<FormControl>
							<MultiSelect
								{...field}
								{...rest}
								onChange={handlerChange}
								values={checkValues}
								error={error}
								size={fontSize}
							/>
						</FormControl>
						<FormMessage errorMessage={errorMessage}>{hint}</FormMessage>
					</FormItem>
				);
			}}
		/>
	);
};
