import { RowRenderSelectArgs } from "@/shared/ui/select/select";
import { Option } from "@/shared/types";
import React from "react";

type OptionsListProps = {
	options: Option[];
	rowRenderer: (props: RowRenderSelectArgs) => React.ReactNode;
};

export const OptionsList = ({ options, rowRenderer }: OptionsListProps) =>
	options?.map((selectOption, index) =>
		rowRenderer({ option: selectOption, key: selectOption.value, index }),
	);
