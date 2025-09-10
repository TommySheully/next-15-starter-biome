import { TdHTMLAttributes } from "react";
import { TableCell, TableRow } from "@/shared/ui/table";
import { cn } from "@/shared/libs";

type TableRowSkeletonProps = Omit<
	TdHTMLAttributes<HTMLTableCellElement>,
	"children"
> & { index: number };

export const TableRowSkeleton = ({
	className,
	index,
	...props
}: TableRowSkeletonProps) => (
	<TableRow className="group">
		<TableCell
			{...props}
			className={cn(
				"animate-pulse bg-background-layer",
				index % 2 !== 0 && "bg-background-stroke",
			)}
		>
			<div className="opacity-0">skeleton</div>
		</TableCell>
	</TableRow>
);
