"use client";

import { useToggle } from "@/shared/hooks";
import { DialogTitle } from "@/shared/ui/dialog";
import { ScrollArea } from "@/shared/ui/scroll-area";
import {
	Sheet,
	SheetContent,
	SheetFooter,
	type SheetContentProps,
	SheetHeader,
	SheetTrigger,
} from "@/shared/ui";

import { type ComponentType, forwardRef, type ReactNode } from "react";
import { cn } from "@/shared/libs/utils";
import type * as React from "react";
import type * as SheetPrimitive from "@radix-ui/react-dialog";
import { ModalWrapper } from "@/shared/ui";

export interface SheetComponentProps
	extends Omit<SheetContentProps, "children"> {
	trigger: (props: { onOpen: () => void }) => ReactNode;
	header?: ReactNode | string;
	footer?: (props: { onClose: () => void; disabled?: boolean }) => ReactNode;
	children: (props: { disabled?: boolean }) => ReactNode;
	isModal?: boolean;
	isDisabled?: boolean;
	wrapper?: ComponentType<{
		children: (props: { disabled?: boolean }) => ReactNode;
		onSuccess?: (...args: any[]) => void;
	}>;
}

export const SheetComponent = forwardRef<
	React.ElementRef<typeof SheetPrimitive.Content>,
	SheetComponentProps
>((props, ref) => {
	const {
		header,
		footer,
		trigger,
		children,
		isModal = true,
		wrapper,
		className,
		isDisabled = false,
		...rest
	} = props;

	const { toggleIsVisible, isVisible, setIsNotVisibleHandler } = useToggle();

	const Wrapper = wrapper ? wrapper : ModalWrapper;

	return (
		<Sheet
			modal={isModal}
			open={isVisible}
			onOpenChange={setIsNotVisibleHandler}
		>
			<SheetTrigger asChild>
				{trigger({ onOpen: toggleIsVisible })}
			</SheetTrigger>
			<SheetContent
				ref={ref}
				{...rest}
				className={cn(
					"min-w-[600px] overflow-hidden flex flex-col backdrop-blur-[200px]",
					className,
				)}
			>
				<DialogTitle className="hidden" />
				<Wrapper onSuccess={setIsNotVisibleHandler}>
					{({ disabled }) => (
						<>
							{header && (
								<SheetHeader disabled={disabled || isDisabled}>
									{header}
								</SheetHeader>
							)}
							<ScrollArea className={cn("h-full")}>
								{children({ disabled: disabled || isDisabled })}
							</ScrollArea>
							{footer && (
								<SheetFooter>
									{footer({
										onClose: setIsNotVisibleHandler,
										disabled: disabled || isDisabled,
									})}
								</SheetFooter>
							)}
						</>
					)}
				</Wrapper>
			</SheetContent>
		</Sheet>
	);
});

SheetComponent.displayName = SheetComponent.name;
