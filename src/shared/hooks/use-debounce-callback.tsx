"use client";

import { useCallback, useRef } from "react";

export const useDebouncedCallback = (delay = 500) => {
	const timerRef = useRef<number>(0);

	return useCallback(
		(cb: Function) => {
			clearTimeout(timerRef.current);

			timerRef.current = setTimeout(cb, delay);
		},
		[delay],
	);
};
