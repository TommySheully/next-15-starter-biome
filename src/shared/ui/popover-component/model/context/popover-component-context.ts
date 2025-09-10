"use client";

import { createContext, useContext } from "react";

type PopoverComponentContextValues = {
	modalIsOpen: boolean;
	openModal: () => void;
	closeModal: () => void;
	toggleModal: () => void;
};

export const PopoverComponentContext =
	createContext<PopoverComponentContextValues | null>(null);

export const usePopoverComponentContext = () => {
	const context = useContext(PopoverComponentContext);

	if (!context) throw new Error("Error");

	return context;
};
