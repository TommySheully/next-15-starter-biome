import type { ReactNode } from "react";

export type Option = {
	label: string | ReactNode;
	value: string;
	parentLabel?: string | null;
	items?: Option[];
	[x: string]: string | number | ReactNode | Option[];
};
