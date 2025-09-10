import type { ReactNode } from "react";
import type {
	Control,
	ControllerFieldState,
	ControllerRenderProps,
	FieldValues,
	Path,
	UseFormStateReturn,
} from "react-hook-form";
import {
	FormControl,
	FormDescription,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/shared/ui/form";

type FormFieldRenderProps<T extends FieldValues> = {
	field: ControllerRenderProps<T, Path<T>>;
	fieldState: ControllerFieldState;
	formState: UseFormStateReturn<T>;
};

export type FormFieldWrapperProps<T extends FieldValues> = {
	control: Control<T>;
	name: Path<T>;
	label?: string;
	description?: string;
	required?: boolean;
	children: (props: FormFieldRenderProps<T>) => ReactNode;
};

export const FormFieldWrapper = <T extends FieldValues>({
	control,
	name,
	label,
	description,
	children,
	required,
}: FormFieldWrapperProps<T>) => {
	return (
		<FormField
			control={control}
			name={name}
			render={(props) => (
				<FormItem>
					{label && <FormLabel required={required}>{label}</FormLabel>}
					<FormControl>{children(props)}</FormControl>
					<FormDescription>{description}</FormDescription>
					<FormMessage>{props.fieldState.error?.message}</FormMessage>
				</FormItem>
			)}
		/>
	);
};
