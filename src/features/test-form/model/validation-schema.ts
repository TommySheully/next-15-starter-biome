import { z } from "zod";

export const testSchema = z.object({
	multiselect: z
		.array(
			z.object({
				label: z.string(),
				value: z.string(),
			}),
		)
		.min(1),
	select: z.string(),
	datepicker: z.date({ message: "Неверная дата" }),
	datepicker_range: z.object({}),
	textfield: z.string(),
	textarea: z.string(),
	checkbox: z.boolean(),
});

export type TestSchema = z.infer<typeof testSchema>;
