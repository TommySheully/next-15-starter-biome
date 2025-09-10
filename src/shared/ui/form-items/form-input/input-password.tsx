"use client";

import { Eye, EyeSlash, Key } from "@/shared/icons";
import { FormInputIcon, FormTextField, InputProps } from "@/shared/ui";
import { forwardRef, useMemo, useState } from "react";

interface InputPasswordProps extends InputProps {
	label?: string;
}

export const InputPassword = forwardRef<HTMLInputElement, InputPasswordProps>(
	({ label, ...props }, ref) => {
		const [isVisible, setIsVisible] = useState<boolean>(false);

		const iconPosition = useMemo(() => (!label ? "all" : "right"), [label]);

		return (
			<div className="relative w-full">
				{!label && (
					<FormInputIcon
						size={props.inputSize}
						value={props.value}
						icon={<Key />}
						isDisabled={props.disabled}
					/>
				)}
				<FormTextField
					{...props}
					ref={ref}
					type={isVisible ? "text" : "password"}
					className="pr-[35px]"
					iconPosition={iconPosition}
				/>
				<button
					type="button"
					onClick={() => setIsVisible((prevState) => !prevState)}
					className="absolute inset-y-0 right-[16px] flex h-full w-[18px] items-center justify-center cursor-pointer border-none bg-transparent p-0"
				>
					{isVisible ? <Eye /> : <EyeSlash />}
				</button>
			</div>
		);
	},
);

InputPassword.displayName = "InputPassword";
