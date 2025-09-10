"use client";

import { useSortable } from "@dnd-kit/sortable";
import { SplitVertical } from "@/shared/icons";
import { cn } from "@/shared/libs";

export const RowDragHandleCell = ({ rowId }: { rowId: string }) => {
	const { attributes, listeners, setNodeRef, isDragging } = useSortable({
		id: rowId,
	});

	return (
		<button
			type="button"
			className={cn(
				"cursor-grab w-[20px] h-[20px] text-pure-base flex items-center shrink-0 [&_svg]:h-full [&_svg]:w-full",
				isDragging && "cursor-grabbing",
			)}
			ref={setNodeRef}
			{...attributes}
			{...listeners}
		>
			<SplitVertical />
		</button>
	);
};
