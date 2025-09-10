"use client";

import type {
	ColumnDef,
	OnChangeFn,
	PaginationState,
	Row,
	SortingState,
} from "@tanstack/react-table";
import {
	flexRender,
	getCoreRowModel,
	useReactTable,
} from "@tanstack/react-table";
import { ArrowDown } from "lucide-react";
import {
	Button,
	DraggableRow,
	EmptyTable,
	Table,
	TableBody,
	TableHead,
	TableHeader,
	TableRow,
} from "@/shared/ui";
import { cn, generateUuid } from "@/shared/libs";

import { Dispatch, SetStateAction } from "react";
import { useCustomTableActiveRow } from "./ui/use-custom-table-active-row";

import { useCustomTableSelectedRows } from "@/shared/ui/custom-table/ui/custom-table-selected-rows";
import { ActiveRowFeature } from "./lib";
import { TableSkeleton } from "./ui/custom-table-skeleton";
import { TablePagination } from "./ui/table-paginations";
import { DragConfig, TableDndWrapper } from "./ui/dnd/table-dnd-wrapper";
import {
	SortableContext,
	verticalListSortingStrategy,
} from "@dnd-kit/sortable";

export type CustomTableProps<Record, Value> = Readonly<{
	columnsConfig: ColumnDef<Record, Value>[];
	rowId: keyof Record;
	rows?: Record[];
	isFetching: boolean;
	sorting?: SortingState;
	onRecordClick?: (record: Row<Record>) => void;
	onSortingChange?: OnChangeFn<SortingState> | undefined;
	className?: {
		wrapperClassNames?: string;
		wrapperInTableClassNames?: string;
		headerClassNames?: string;
	};
	dragConfig?: DragConfig<Record>;

	pagination?: {
		paginationTitle: string;
		pageIndex: number;
		setPage: (page: number) => void;
		pageSize: number;
		setPageSize: (pageSize: number) => void;
		totalPages: number;
		setTotalPages: Dispatch<SetStateAction<number>>;
		setPagination: (paginationState: PaginationState) => void;
		handleResetPagination: (pageSize: number) => void;
	};
}>;

export const CustomTable = <Record, Value>({
	columnsConfig,
	rowId,
	rows = [],
	isFetching,
	sorting,
	onRecordClick,
	onSortingChange,
	className,
	pagination,
	dragConfig,
}: CustomTableProps<Record, Value>) => {
	const [activeRow, setActiveRow] = useCustomTableActiveRow();

	const { selectedRows, setSelectedRows } = useCustomTableSelectedRows();

	const table = useReactTable({
		_features: [ActiveRowFeature],
		columns: columnsConfig,
		data: rows,
		state: {
			sorting,
			activeRow,
			rowSelection: selectedRows ?? {},
			pagination: {
				pageIndex: pagination?.pageIndex ?? 1,
				pageSize: pagination?.pageSize ?? 15,
			},
		},
		getRowId: (row) => row?.[rowId] as unknown as string,
		getCoreRowModel: getCoreRowModel(),
		manualPagination: true,
		manualSorting: true,
		enableRowSelection: true,
		enableActiveRow: true,
		onRowSelectionChange: setSelectedRows,
		onActiveRowChange: setActiveRow,
		onSortingChange,
	});

	const { getRowModel, getHeaderGroups } = table;

	const headerGroups = getHeaderGroups();
	const rowsModel = getRowModel();
	const isRow = !!rowsModel.rows.length;

	return (
		<div
			className={cn(
				"flex flex-col w-full h-full overflow-auto items-end outline-none ",
				className?.wrapperClassNames,
			)}
		>
			<TableDndWrapper config={dragConfig} records={rows}>
				<Table className={className?.wrapperInTableClassNames}>
					<TableHeader>
						{headerGroups.map((headerGroup) => (
							<TableRow key={headerGroup.id}>
								{headerGroup.headers.map((header) => (
									<TableHead
										key={header.id}
										style={{
											width: `${header.column.columnDef.size}%`,
											minWidth: `${header.column.columnDef.minSize}%`,
											maxWidth: `${header.column.columnDef.maxSize}%`,
										}}
									>
										<div
											className={cn(
												"flex items-center gap-2 text-left duration-300 w-fit group/column",
												header.column.getCanSort() &&
													"hover:text-pure-base cursor-pointer",
												className?.headerClassNames,
											)}
											onClick={header.column.getToggleSortingHandler()}
										>
											{header.column.getIsSorted() && (
												<Button
													variant="form-icon"
													size="s"
													className={cn(
														"rotate-0 ",
														header.column.getCanSort() &&
															"group-hover/column:text-pure-base cursor-pointer",
														header.column.getIsSorted() === "asc" &&
															"rotate-180",
													)}
												>
													<ArrowDown className="h-2 w-2" />
												</Button>
											)}
											{flexRender(
												header.column.columnDef.header,
												header.getContext(),
											)}
										</div>
									</TableHead>
								))}
							</TableRow>
						))}
					</TableHeader>
					<TableBody>
						<SortableContext
							items={dragConfig?.ids ?? []}
							strategy={verticalListSortingStrategy}
						>
							{isFetching ? (
								<TableSkeleton
									colSpan={columnsConfig?.length}
									itemsCount={pagination?.pageSize ?? 10}
								/>
							) : (
								<>
									{isRow ? (
										rowsModel?.rows?.map((record, index) => (
											<DraggableRow
												key={generateUuid()}
												index={index}
												rowId={rowId}
												row={record}
												onRecordClick={onRecordClick}
												table={table}
											/>
										))
									) : (
										<EmptyTable colSpan={columnsConfig?.length} />
									)}
								</>
							)}
						</SortableContext>
					</TableBody>
				</Table>
				{pagination && (
					<TablePagination
						page={pagination?.pageIndex}
						perPage={pagination?.pageSize}
						setPerPage={pagination?.setPageSize}
						totalPage={pagination?.totalPages}
						loading={isFetching}
						title={pagination?.paginationTitle}
						{...pagination}
					/>
				)}
			</TableDndWrapper>
		</div>
	);
};
