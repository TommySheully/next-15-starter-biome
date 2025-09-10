"use client";

import { useState } from "react";
export const updateSessionStorage = <T>(key: string, defaultValue: T) => {
	try {
		const value = sessionStorage.getItem(key);
		if (value) {
			return JSON.parse(value);
		} else {
			sessionStorage.setItem(key, JSON.stringify(defaultValue));
			return defaultValue;
		}
	} catch (error) {
		sessionStorage.setItem(key, JSON.stringify(defaultValue));
		return defaultValue;
	}
};

export const useSessionStorage = <T>(
	key: string,
	defaultValue: T,
): [T, (valueOrFn: T | ((value: T) => T)) => void] => {
	const sessionStorageDefaultValue = updateSessionStorage(key, defaultValue);
	const [sessionStorageValue, setSessionStorageValue] = useState<T>(
		sessionStorageDefaultValue,
	);

	const setSessionStorageStateValue = (stateValue: T | ((value: T) => T)) => {
		let newValue: T;
		if (typeof stateValue === "function") {
			const callback = stateValue as (value: T) => T;
			newValue = callback(sessionStorageValue);
		} else {
			newValue = stateValue;
		}
		sessionStorage.setItem(key, JSON.stringify(newValue));
		setSessionStorageValue(newValue);
	};

	return [sessionStorageValue, setSessionStorageStateValue];
};
