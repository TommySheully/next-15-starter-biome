"use client";

import { useCallback, useState } from "react";

export const useToggle = (defaultState: boolean = false) => {
	const [isVisible, setIsVisible] = useState<boolean>(defaultState);

	const setIsVisibleHandler = useCallback(() => {
		if (!isVisible) {
			setIsVisible(true);
		}
	}, [isVisible]);

	const setIsNotVisibleHandler = useCallback(() => {
		if (isVisible) {
			setIsVisible(false);
		}
	}, [isVisible]);

	const toggleIsVisible = useCallback(() => {
		setIsVisible((currState) => !currState);
	}, []);

	return {
		isVisible,
		setIsVisibleHandler,
		setIsNotVisibleHandler,
		toggleIsVisible,
	};
};
