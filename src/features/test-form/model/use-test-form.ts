"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback } from "react";
import { useForm } from "react-hook-form";

import { createDefaultValues } from "./create-default-values";
import { testSchema } from "./validation-schema";

import type { TestSchema } from "./validation-schema";

export const useTestForm = () => {
	const form = useForm<TestSchema>({
		resolver: zodResolver(testSchema),
		defaultValues: createDefaultValues(),
		mode: "onBlur",
	});

	const handleSubmit = useCallback(
		(data: TestSchema, onSuccess?: () => void) => {
			console.log("data", data);
		},
		[],
	);

	return {
		state: { form },
		methods: {
			handleSubmit,
		},
	};
};
