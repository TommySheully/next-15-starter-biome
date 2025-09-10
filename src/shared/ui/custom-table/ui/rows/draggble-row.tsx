"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSSProperties } from "react";
import { CSS } from "@dnd-kit/utilities";
import { DefaultRow, DefaultRowProps } from "./default-row";
import { cn } from "@/shared/libs";
import { Table } from "@tanstack/react-table";
type DraggableRowProps<Record> = DefaultRowProps<Record> & {
	rowId: keyof Record;
	table: Table<Record>;
};

export const DraggableRow = <Record,>({
	row,
	rowId,
	...defaultProps
}: DraggableRowProps<Record>) => {
	const { transform, transition, setNodeRef, isDragging } = useSortable({
		id: row.original[rowId] as string,
	});

	const style: CSSProperties = {
		transform: CSS.Transform.toString(transform),
		transition: transition,
		zIndex: isDragging ? 1 : 0,
		position: "relative",
	};
	return (
		<DefaultRow<Record>
			ref={setNodeRef}
			style={style}
			row={row}
			className={cn(
				isDragging &&
					"cursor-grabbing rounded-[4px] bg-white shadow-2xl dark:bg-transparence-primary-30 backdrop-blur-sm",
			)}
			{...defaultProps}
		/>
	);
};
