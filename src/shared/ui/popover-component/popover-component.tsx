import { PopoverComponentDialog, type PopoverComponentDialogProps } from "./ui";
import { PopoverComponentContextProvider } from "./model/context";

export type PopoverComponentProps = PopoverComponentDialogProps;

export const PopoverComponent = ({
	children,
	...restProps
}: PopoverComponentProps) => {
	return (
		<PopoverComponentContextProvider>
			<PopoverComponentDialog {...restProps}>{children}</PopoverComponentDialog>
		</PopoverComponentContextProvider>
	);
};
