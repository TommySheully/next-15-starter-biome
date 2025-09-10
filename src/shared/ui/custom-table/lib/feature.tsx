import { functionalUpdate, makeStateUpdater } from "@tanstack/react-table";

import type {
	RowData,
	Table,
	TableFeature,
	Updater,
} from "@tanstack/react-table";
import {
	ActiveRowOptions,
	ActiveRowState,
	ActiveRowTableState,
} from "../types";

export const ActiveRowFeature: TableFeature<unknown> = {
	getInitialState: (state): ActiveRowTableState => {
		return {
			activeRow: { row: null, index: 0 },
			...state,
		};
	},

	getDefaultOptions: <T extends RowData>(table: Table<T>): ActiveRowOptions => {
		return {
			enableActiveRow: true,
			onActiveRowChange: makeStateUpdater("activeRow", table),
		} as ActiveRowOptions;
	},

	createTable: <TData extends RowData>(table: Table<TData>): void => {
		table.setActiveRow = (updater) => {
			if (!table.options.enableActiveRow) return;
			const safeUpdater: Updater<ActiveRowState> = (old) => {
				return functionalUpdate(updater, old);
			};
			table.options.onActiveRowChange?.(safeUpdater);
		};
		table.getActiveRow = () => {
			return table.getState().activeRow as ActiveRowState;
		};
		table.getIsActiveRowById = (rowId: string) => {
			return table.getState().activeRow?.row?.id === rowId;
		};
	},
};
