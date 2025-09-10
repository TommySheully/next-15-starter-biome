"use client";

import { TestForm } from "@/features/test-form";
import { FormInput } from "@/shared/ui";

export default function FormPage() {
	return (
		<TestForm>
			{({ control }) => (
				<div className="flex flex-col gap-4 p-4">
					<FormInput control={control} name="textfield" label="Textfield" />
				</div>
			)}
		</TestForm>
	);
}
