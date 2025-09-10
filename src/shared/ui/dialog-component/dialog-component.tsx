"use client";

import { useToggle } from "@/shared/hooks";
import { type ComponentType, forwardRef, type ReactNode } from "react";
import { cn } from "@/shared/libs";
import type * as React from "react";
import type * as DialogPrimitive from "@radix-ui/react-dialog";
import { ModalWrapper } from "./ui";
import {
	Dialog,
	type DialogContentProps,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/shared/ui/dialog";

export interface DialogComponentProps
	extends Omit<DialogContentProps, "children"> {
	trigger: (props: { onOpen: () => void }) => ReactNode;
	header?: ReactNode | string;
	footer?: (props: { onClose: () => void; disabled?: boolean }) => ReactNode;
	children: (props: { disabled?: boolean; onClose: () => void }) => ReactNode;
	isModal?: boolean;
	wrapper?: ComponentType<{
		children: (props: { disabled?: boolean }) => ReactNode;
		onSuccess?: (...args: any[]) => void;
	}>;
	classNames?: { wrapperContainer?: string };
}

export const DialogComponent = forwardRef<
	React.ElementRef<typeof DialogPrimitive.Content>,
	DialogComponentProps
>((props, ref) => {
	const {
		header,
		footer,
		trigger,
		children,
		className,
		isModal = true,
		wrapper,
		isDisabled = false,
		...rest
	} = props;
	const { toggleIsVisible, isVisible, setIsNotVisibleHandler } =
		useToggle(false);
	const Wrapper = wrapper ? wrapper : ModalWrapper;

	return (
		<Dialog
			modal={isModal}
			open={isVisible}
			onOpenChange={setIsNotVisibleHandler}
		>
			<DialogTrigger asChild>
				{trigger({ onOpen: toggleIsVisible })}
			</DialogTrigger>
			<DialogContent
				ref={ref}
				{...rest}
				aria-describedby={undefined}
				className={cn(
					"overflow-hidden flex flex-col h-fit backdrop-blur-[200px]",
					className,
				)}
			>
				<DialogTitle className="hidden" />
				<Wrapper onSuccess={setIsNotVisibleHandler}>
					{({ disabled }) => (
						<>
							{header && (
								<DialogHeader disabled={disabled || isDisabled}>
									<DialogDescription className="sr-only" />
									{header}
								</DialogHeader>
							)}

							<div className={cn("max-h-[80vh] overflow-auto p-6")}>
								{children({
									disabled: disabled || isDisabled,
									onClose: setIsNotVisibleHandler,
								})}
							</div>
							{footer && (
								<DialogFooter>
									{footer({
										onClose: setIsNotVisibleHandler,
										disabled: disabled || isDisabled,
									})}
								</DialogFooter>
							)}
						</>
					)}
				</Wrapper>
			</DialogContent>
		</Dialog>
	);
});

DialogComponent.displayName = DialogComponent.name;
