"use client";

import { type ReactNode, useMemo } from "react";
import {
	Button,
	FormControl,
	FormField,
	FormIconButton,
	FormInputIcon,
	FormItem,
	type FormItemProps,
	FormLabel,
	FormMessage,
	getIconPosition,
	Input,
	type InputProps,
} from "@/shared/ui";

import {
	type Control,
	type FieldValues,
	type Path,
	useFormContext,
} from "react-hook-form";
import { XIcon } from "lucide-react";
import { cn } from "@/shared/libs/utils";
import { useTranslations } from "next-intl";

export interface FormInputProps<FormValues extends FieldValues>
	extends Omit<InputProps, "error" | "inputSize">,
		FormItemProps {
	control: Control<FormValues>;
	name: Path<FormValues>;
	clearable?: boolean;
	icon?: (value: any, disabled: boolean) => ReactNode;
	leftIcon?: ReactNode;
	isOnlyDigit?: boolean;
}

const ClearButton = ({
	onClear,
	disabled,
}: {
	onClear: () => void;
	disabled: boolean;
}) => {
	const t = useTranslations();
	return (
		<Button
			variant="form-icon"
			color="secondary"
			onClick={onClear}
			disabled={disabled}
			className="absolute text-transparence-base-60 top-1/2 right-[16px] transform -translate-y-1/2 flex items-center justify-center cursor-pointer"
		>
			<XIcon className="min-h-[20px] min-w-[20px]" />
			<span className="sr-only">
				{t("components.form.input.password_visibility")}
			</span>
		</Button>
	);
};

export const FormInput = <T extends FieldValues>(props: FormInputProps<T>) => {
	const {
		control,
		name,
		fontSize,
		label,
		hint,
		required,
		clearable,
		icon,
		leftIcon,
		disabled = false,
		errorMessage,
		isOnlyDigit = false,
		...rest
	} = props;
	const { resetField } = useFormContext();

	const iconPosition = useMemo(
		() => getIconPosition(!!clearable, !!icon, !!leftIcon),
		[clearable, icon, leftIcon],
	);

	return (
		<FormField
			control={control}
			name={name}
			textSizeVariant={fontSize}
			render={({ field, fieldState: { error } }) => {
				const isDisabled = disabled || (field.disabled ?? false);
				return (
					<FormItem>
						{label && <FormLabel required={required}>{label}</FormLabel>}
						<div className="relative">
							{leftIcon && (
								<FormInputIcon
									size={fontSize}
									value={field.value}
									icon={leftIcon}
									isDisabled={isDisabled}
								/>
							)}
							<FormControl>
								<Input
									{...field}
									{...rest}
									onChange={(e) => {
										field.onChange(e);

										if (isOnlyDigit) {
											field.onChange(e.target.value.replace(/\D/g, ""));
										}
									}}
									error={error}
									value={field.value ? field.value : ""}
									disabled={isDisabled}
									iconPosition={iconPosition}
									className={cn(rest.className)}
									inputSize={fontSize}
								/>
							</FormControl>
							{field.value && clearable && !icon ? (
								<ClearButton
									disabled={isDisabled}
									onClear={() => resetField?.(name)}
								/>
							) : null}
							{!clearable && icon && (
								<FormIconButton
									size={fontSize}
									icon={icon}
									value={field.value}
									isDisabled={isDisabled}
								/>
							)}
						</div>
						<FormMessage errorMessage={errorMessage}>{hint}</FormMessage>
					</FormItem>
				);
			}}
		/>
	);
};
