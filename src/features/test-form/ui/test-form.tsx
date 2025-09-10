"use client";
import { Form } from "@/shared/ui";

import type { ReactNode } from "react";
import { type TestSchema, useTestForm } from "../model";
import type { Control } from "react-hook-form";

type CreteNewTaskFormProps = {
	children: (props: {
		disabled?: boolean;
		control: Control<TestSchema>;
	}) => ReactNode;
	onSuccess?: (...arg: any) => void;
};

export const TestForm = (props: CreteNewTaskFormProps) => {
	const { children, onSuccess } = props;
	const {
		state: { form },
		methods,
	} = useTestForm();

	return (
		<Form {...form}>
			<form
				className="flex flex-col h-full"
				onSubmit={form.handleSubmit((formData) =>
					methods.handleSubmit(formData, onSuccess),
				)}
			>
				{children({
					disabled: form.formState.isSubmitting,
					control: form.control,
				})}
			</form>
		</Form>
	);
};
