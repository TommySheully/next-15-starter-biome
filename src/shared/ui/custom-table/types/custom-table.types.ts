import type { OnChangeFn, Updater, RowData, Row } from "@tanstack/react-table";

export type ActiveRowState<T extends RowData = unknown> = {
	row: Row<T> | null;
	index: number;
};

export interface ActiveRowTableState {
	activeRow: ActiveRowState;
}

export interface ActiveRowOptions {
	enableActiveRow?: boolean;
	onActiveRowChange?: OnChangeFn<ActiveRowState>;
}

export interface ActiveRowInstance {
	setActiveRow: (updater: Updater<ActiveRowState>) => void;
	getActiveRow: () => ActiveRowState;
	getIsActiveRowById: (rowId: string) => boolean;
}

declare module "@tanstack/react-table" {
	interface TableState extends ActiveRowTableState {}

	interface TableOptionsResolved<TData extends RowData>
		extends ActiveRowOptions {}

	interface Table<TData extends RowData> extends ActiveRowInstance {}
}
