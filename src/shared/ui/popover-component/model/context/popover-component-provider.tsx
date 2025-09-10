"use client";

import { PopoverComponentContext } from "./popover-component-context";

import type { ReactNode } from "react";
import { useToggle } from "@/shared/hooks";

type PopoverComponentProviderProps = {
	children: ReactNode;
};

export const PopoverComponentContextProvider = ({
	children,
}: PopoverComponentProviderProps) => {
	const {
		isVisible,
		setIsVisibleHandler,
		setIsNotVisibleHandler,
		toggleIsVisible,
	} = useToggle();
	return (
		<PopoverComponentContext.Provider
			value={{
				modalIsOpen: isVisible,
				openModal: setIsVisibleHandler,
				closeModal: setIsNotVisibleHandler,
				toggleModal: toggleIsVisible,
			}}
		>
			{children}
		</PopoverComponentContext.Provider>
	);
};
