import { useFormatter } from "next-intl";
import { ReactNode } from "react";

export type Option = {
	label: string | ReactNode;
	value: string;
	parentLabel?: string | null;
	items?: Option[];
	[x: string]: string | number | ReactNode | Option[];
};

export type Formatter = ReturnType<typeof useFormatter>;
