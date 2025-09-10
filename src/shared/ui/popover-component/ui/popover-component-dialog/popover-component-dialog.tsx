import { useCallback } from "react";

import { Popover, PopoverContent, PopoverTrigger } from "@/shared/ui/popover";

import type { ReactNode } from "react";
import { cn } from "@/shared/libs";
import type { PopoverContentProps } from "@radix-ui/react-popover";
import { usePopoverComponentContext } from "../../model/context";

export type PopoverComponentDialogProps = {
	trigger: ReactNode;
	children: ({ closeModal }: { closeModal: () => void }) => ReactNode;
	onCloseAction?: () => void;
	className?: {
		content?: string;
	};
	isModal?: boolean;
} & Pick<PopoverContentProps, "side" | "align">;

export const PopoverComponentDialog = ({
	isModal = true,
	align = "start",
	trigger,
	children,
	onCloseAction,
	className,
	side,
}: PopoverComponentDialogProps) => {
	const { modalIsOpen, closeModal, toggleModal } = usePopoverComponentContext();

	const handleToggleModal = useCallback(() => {
		toggleModal();
		if (!modalIsOpen && onCloseAction) {
			onCloseAction();
		}
	}, [onCloseAction, modalIsOpen, toggleModal]);

	return (
		<Popover
			open={modalIsOpen}
			onOpenChange={handleToggleModal}
			modal={isModal}
		>
			<PopoverTrigger asChild={true} className="cursor-pointer">
				{trigger}
			</PopoverTrigger>
			<PopoverContent
				className={cn(
					"min-w-[--radix-popover-trigger-width] max-h-[calc(var(--radix-popover-content-available-height)-32px)] w-[--radix-popover-trigger-width] overflow-y-auto h-full flex flex-col p-4 pt-6 gap-4",
					className?.content,
				)}
				align={align}
				side={side}
			>
				{children({ closeModal })}
			</PopoverContent>
		</Popover>
	);
};
