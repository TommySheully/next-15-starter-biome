"use client";

import * as React from "react";
import type * as LabelPrimitive from "@radix-ui/react-label";
import { Slot } from "@radix-ui/react-slot";
import type { ControllerProps, FieldPath, FieldValues } from "react-hook-form";
import { useFormContext, FormProvider, Controller } from "react-hook-form";

import { cn } from "@/shared/libs/utils";
import { Label } from "@/shared/ui/label/label";
import { cva } from "class-variance-authority";
import { useTranslations } from "next-intl";

const Form = FormProvider;

export type TextSizeVariants = "s" | "m" | "l" | undefined | null;

export interface FormItemProps {
	/**
	 * @deprecated
	 */
	errorMessage?: string;
	label?: string;
	fontSize?: TextSizeVariants;
	hint?: string;
	required?: boolean;
}

const textSizeVariants = cva("", {
	variants: {
		size: {
			s: "regular-s",
			m: "regular-m",
			l: "regular-m",
		},
	},
	defaultVariants: {
		size: "l",
	},
});

const itemGapVariants = cva("", {
	variants: {
		size: {
			s: "gap-sx",
			m: "gap-sm",
			l: "gap-sm",
		},
	},
	defaultVariants: {
		size: "l",
	},
});

const messagePaddingVariants = cva("", {
	variants: {
		size: {
			s: "px-xs",
			m: "px-xl",
			l: "px-s",
		},
	},
	defaultVariants: {
		size: "l",
	},
});

type FormFieldContextValue<
	TFieldValues extends FieldValues = FieldValues,
	TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = {
	name: TName;
	textSizeVariant?: TextSizeVariants;
};

const FormFieldContext = React.createContext<FormFieldContextValue>(
	{} as FormFieldContextValue,
);

const FormField = <
	TFieldValues extends FieldValues = FieldValues,
	TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
	textSizeVariant,
	...props
}: ControllerProps<TFieldValues, TName> & {
	textSizeVariant?: TextSizeVariants;
}) => {
	return (
		<FormFieldContext.Provider value={{ name: props.name, textSizeVariant }}>
			<Controller {...props} />
		</FormFieldContext.Provider>
	);
};

const useFormField = () => {
	const fieldContext = React.useContext(FormFieldContext);
	const itemContext = React.useContext(FormItemContext);
	const { getFieldState, formState } = useFormContext();

	const fieldState = getFieldState(fieldContext.name, formState);

	if (!fieldContext) {
		throw new Error("useFormField should be used within <FormField>");
	}

	const { id } = itemContext;

	return {
		id,
		name: fieldContext.name,
		textSizeVariant: fieldContext.textSizeVariant,
		formItemId: `${id}-form-item`,
		formDescriptionId: `${id}-form-item-description`,
		formMessageId: `${id}-form-item-message`,
		...fieldState,
	};
};

type FormItemContextValue = {
	id: string;
};

const FormItemContext = React.createContext<FormItemContextValue>(
	{} as FormItemContextValue,
);

const FormItem = React.forwardRef<
	HTMLDivElement,
	React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
	const id = React.useId();
	const { textSizeVariant } = useFormField();

	return (
		<FormItemContext.Provider value={{ id }}>
			<div
				ref={ref}
				className={cn(
					itemGapVariants({ size: textSizeVariant }),
					"flex flex-col w-full",
					className,
				)}
				{...props}
			/>
		</FormItemContext.Provider>
	);
});
FormItem.displayName = "FormItem";

const FormLabel = React.forwardRef<
	React.ElementRef<typeof LabelPrimitive.Root>,
	React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root> & {
		required?: boolean;
		isDisabled?: boolean;
	}
>(({ className, required, isDisabled = false, ...props }, ref) => {
	const { error, formItemId, textSizeVariant } = useFormField();

	return (
		<Label
			ref={ref}
			className={cn(
				"text-transparence-base-60 w-fit",
				{
					"text-transparence-base-30": isDisabled,
				},
				required &&
					'after:ml-0.5 after:text-md after:text-pure-red after:content-["*"]',
				textSizeVariants({ size: textSizeVariant }),
				className,
			)}
			htmlFor={formItemId}
			{...props}
		/>
	);
});
FormLabel.displayName = "FormLabel";

const FormControl = React.forwardRef<
	React.ElementRef<typeof Slot>,
	React.ComponentPropsWithoutRef<typeof Slot>
>(({ ...props }, ref) => {
	const { error, formItemId, formDescriptionId, formMessageId } =
		useFormField();

	return (
		<Slot
			ref={ref}
			id={formItemId}
			aria-describedby={
				!error
					? `${formDescriptionId}`
					: `${formDescriptionId} ${formMessageId}`
			}
			aria-invalid={!!error}
			{...props}
		/>
	);
});
FormControl.displayName = "FormControl";

const FormDescription = React.forwardRef<
	HTMLParagraphElement,
	React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => {
	const { formDescriptionId, textSizeVariant } = useFormField();

	return (
		<p
			ref={ref}
			id={formDescriptionId}
			className={cn(
				"text-muted-foreground",
				textSizeVariants({ size: textSizeVariant }),
			)}
			{...props}
		/>
	);
});
FormDescription.displayName = "FormDescription";

const FormMessage = React.forwardRef<
	HTMLParagraphElement,
	React.HTMLAttributes<HTMLParagraphElement> & {
		errorMessage?: string;
	}
>(({ className, children, errorMessage, ...props }, ref) => {
	const { error, formMessageId, textSizeVariant } = useFormField();
	const translationFn = useTranslations() || {};

	const body =
		errorMessage || (error ? translationFn(String(error?.message)) : children);
	if (!body) {
		return null;
	}

	return (
		<p
			ref={ref}
			id={formMessageId}
			className={cn(
				"text-transparence-base-80",
				error && "text-pure-red",
				textSizeVariants({ size: textSizeVariant }),
				messagePaddingVariants({ size: textSizeVariant }),
				className,
			)}
			{...props}
		>
			{body}
		</p>
	);
});
FormMessage.displayName = "FormMessage";

export {
	useFormField,
	Form,
	FormItem,
	FormLabel,
	FormControl,
	FormDescription,
	FormMessage,
	FormField,
};
