import { useAtom } from "jotai";
import { atomWithDefault } from "jotai/utils";
import { useCallback } from "react";

import type { RowSelectionState } from "@tanstack/react-table";

const INITIAL_VALUE: RowSelectionState = {};

export const selectedRowsAtom = atomWithDefault<RowSelectionState>(
	() => INITIAL_VALUE,
);

export const useCustomTableSelectedRows = () => {
	const [selectedRows, setSelectedRows] = useAtom(selectedRowsAtom);

	const handleResetSelectedRows = useCallback(
		() => setSelectedRows(INITIAL_VALUE),
		[setSelectedRows],
	);
	return {
		selectedRows,
		setSelectedRows,
		handleResetSelectedRows,
	};
};
