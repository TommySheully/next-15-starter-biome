import { cn } from "@/shared/libs";
import { TableCell, TableRow } from "@/shared/ui/table";
import { flexRender, Row, Table } from "@tanstack/react-table";
import { HTMLAttributes, Ref } from "react";

export type DefaultRowProps<Record> = {
	row: Row<Record>;
	index: number;
	onRecordClick?: (record: Row<Record>) => void;
	className?: string;
	ref?: Ref<HTMLTableRowElement>;
	table: Table<Record>;
} & HTMLAttributes<HTMLTableRowElement>;

export const DefaultRow = <Record,>({
	row,
	index,
	onRecordClick,
	ref,
	className,
	table,
	...rest
}: DefaultRowProps<Record>) => {
	const visibleCells = row.getVisibleCells();
	const isActive = row?.getIsSelected();
	return (
		<TableRow
			ref={ref}
			id={row.id}
			key={row.id}
			data-state={isActive && "selected"}
			className={cn(
				"",
				{
					"cursor-pointer": onRecordClick,
					"bg-accent": isActive,
					"bg-transparence-base-3": index % 2 !== 0 && !isActive,
				},
				className,
			)}
			data-testid="table-row"
			onClick={() => onRecordClick?.(row)}
			{...rest}
		>
			{visibleCells.map((visibleCell) => (
				<TableCell
					key={visibleCell.id}
					style={{
						width: `${visibleCell.column.columnDef.size}%`,
						minWidth: `${visibleCell.column.columnDef.minSize}%`,
						maxWidth: `${visibleCell.column.columnDef.maxSize}%`,
					}}
				>
					{flexRender(
						visibleCell.column.columnDef.cell,
						visibleCell.getContext(),
					)}
				</TableCell>
			))}
		</TableRow>
	);
};
