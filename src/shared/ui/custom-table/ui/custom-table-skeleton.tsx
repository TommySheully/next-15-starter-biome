import { TdHTMLAttributes } from "react";
import { TableRowSkeleton } from "./table-row-skeleton";

type SkeletonProps = Omit<TdHTMLAttributes<HTMLTableCellElement>, "children">;
type TableSkeletonProps = Readonly<{
	itemsCount: number;
}> &
	SkeletonProps;

export const TableSkeleton = ({ itemsCount, ...props }: TableSkeletonProps) => {
	const items = new Array(itemsCount ?? 4).fill("");

	return items.map((item, index) => (
		<TableRowSkeleton key={index} index={index} {...props} />
	));
};
