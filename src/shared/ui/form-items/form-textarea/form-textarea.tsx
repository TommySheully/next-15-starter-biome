import type { Control, FieldValues, Path } from "react-hook-form";
import {
	FormControl,
	FormField,
	FormItem,
	type FormItemProps,
	FormLabel,
	FormMessage,
	Textarea,
	type TextAreaProps,
} from "@/shared/ui";

export interface FormTextareaProps<FormValues extends FieldValues>
	extends Omit<TextAreaProps, "error" | "inputSize">,
		FormItemProps {
	control: Control<FormValues>;
	name: Path<FormValues>;
}

export const FormTextarea = <T extends FieldValues>(
	props: FormTextareaProps<T>,
) => {
	const {
		control,
		name,
		fontSize,
		label,
		hint,
		required,
		errorMessage,
		...rest
	} = props;
	return (
		<FormField
			control={control}
			name={name}
			textSizeVariant={fontSize}
			render={({ field, fieldState: { error } }) => (
				<FormItem className="h-full">
					{label && <FormLabel required={required}>{label}</FormLabel>}
					<FormControl>
						<Textarea
							{...field}
							{...rest}
							error={error}
							textareaSize={fontSize}
						/>
					</FormControl>
					<FormMessage>{hint}</FormMessage>
				</FormItem>
			)}
		/>
	);
};
