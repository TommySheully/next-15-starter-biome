"use client";

import { Button } from "@/shared/ui/button";
import type { ReactNode } from "react";
import { cn } from "@/shared/libs/utils";
import { cva } from "class-variance-authority";
import type { Size } from "@/shared/ui/button";

export interface FormIconButtonProps {
	isDisabled: boolean;
	size: Size;
	value: any;
	/**
	 * Функция, которая возвращает React-компонент для иконки.
	 *
	 * @param {any} value - Значение, которое передается в иконку.
	 * @param {boolean} disabled - Флаг, указывающий, отключена ли иконка.
	 * @returns {ReactNode} - React-компонент, который будет отображаться как иконка. он обязательно должен быть обернут в React.element которому можно передавать методы этого элемента
	 */
	icon: (value: any, disabled: boolean) => React.ReactNode;
}

const paddingRightIconVariants = cva(
	"absolute text-transparence-base-60 top-1/2 transform -translate-y-1/2 flex items-center justify-center cursor-pointer",
	{
		variants: {
			size: {
				s: "right-[12px] ",
				m: "right-[14px] ",
				l: "right-[16px] ",
			},
		},
		defaultVariants: {
			size: "l",
		},
	},
);

export const FormIconButton = ({
	value,
	isDisabled,
	icon,
	size,
}: FormIconButtonProps) => (
	<Button
		variant="form-icon"
		color="secondary"
		size={size}
		disabled={isDisabled}
		className={cn(paddingRightIconVariants({ size }), {
			"text-pure-base hover:text-pure-base ": value,
			"text-transparence-base-30 hover:text-transparence-base-30": isDisabled,
		})}
	>
		{icon?.(value, isDisabled)}
	</Button>
);

interface FormInputIconProps {
	icon: ReactNode;
	isDisabled?: boolean;
	size: Size;
	value: any;
}

const paddingLeftIconVariants = cva(
	"absolute text-transparence-base-60 top-1/2 transform -translate-y-1/2 flex items-center justify-center shrink-0 [&_svg]:h-full [&_svg]:w-full",
	{
		variants: {
			size: {
				s: "left-[12px] h-[16px] w-[16px]",
				m: "left-[14px] h-[18px] w-[18px]",
				l: "left-[16px] h-[20px] w-[20px]",
			},
		},
		defaultVariants: {
			size: "l",
		},
	},
);

export const FormInputIcon = ({
	value,
	isDisabled,
	icon,
	size,
}: FormInputIconProps) => (
	<span
		className={cn(paddingLeftIconVariants({ size }), {
			"text-pure-base hover:text-pure-base": value,
			"text-transparence-base-30 hover:text-transparence-base-30": isDisabled,
		})}
	>
		{icon}
	</span>
);
