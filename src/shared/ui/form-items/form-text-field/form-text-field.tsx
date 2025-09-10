"use client";

import { forwardRef } from "react";
import { Input, InputProps } from "@/shared/ui";
import { useFormField } from "@/shared/ui/form";

export interface FormTextFieldProps extends InputProps {}

export const FormTextField = forwardRef<HTMLInputElement, FormTextFieldProps>(
	(props, ref) => {
		const { error, formItemId } = useFormField();

		return <Input {...props} id={formItemId} error={error} ref={ref} />;
	},
);

FormTextField.displayName = "FormTextField";
