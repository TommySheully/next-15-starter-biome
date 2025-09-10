export type Guard<T> = (src: unknown) => src is T;

export const isString = (src: unknown): src is string =>
	typeof src === "string";

export const isNumber = (src: unknown): src is Number =>
	typeof src === "number";

export const isNull = (src: unknown): src is null => src === null;

export const isUndefined = (src: unknown): src is undefined =>
	src === undefined;

export const isBoolean = (src: unknown): src is boolean =>
	typeof src === "boolean";

export const isObject = (src: unknown): src is Record<string, any> =>
	isDefined(src) && typeof src === "object";

export const isDefined = <T>(src: T | null | undefined): src is T =>
	!(isNull(src) || isUndefined(src));

export const isDate = (src: unknown): src is Date => src instanceof Date;

export const isFunction = (src: unknown): src is Function => {
	return isDefined(src) && typeof src === "function";
};
