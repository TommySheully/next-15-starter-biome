import { isFunction } from "@/shared/guards";

export const generateUuid = (): string => {
	//check support crypto.randomUUID
	if (isFunction(crypto.randomUUID)) return crypto.randomUUID();

	return `${1e7}${-1e3}${-4e3}${-8e3}${-1e11}`.replace(/[018]/g, (c) => {
		return (
			parseInt(c) ^
			// @ts-ignore
			(crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (parseInt(c) / 4)))
		).toString(16);
	});
};
