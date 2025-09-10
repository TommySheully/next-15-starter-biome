"use client";

import { createContext, useContext } from "react";

import type { OnChangeFn, RowSelectionState } from "@tanstack/react-table";

export type CustomTableSelectedRowsValue = {
	onRowSelection: OnChangeFn<RowSelectionState> | undefined;
	rowSelection: RowSelectionState | undefined;
	handleReset: () => void;
};

export const CustomTableSelectedRowsContext =
	createContext<CustomTableSelectedRowsValue | null>(null);

export const useCustomTableSelectedRowsContext = () => {
	const context = useContext(CustomTableSelectedRowsContext);

	if (!context) {
		throw new Error("Selected Table rows is undefined!");
	}

	return context;
};
