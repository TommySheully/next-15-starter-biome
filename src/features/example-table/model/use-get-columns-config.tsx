import { Formatter } from "@/shared/types/type";
import type { ColumnDef, Row } from "@tanstack/react-table";
import type { ReactNode } from "react";

type ExampleConfig = {
	id: string;
	title: string;
	serial_number: string;
};

type UseGetColumnsConfigProps = {
	formatter: Formatter;
	rowActions?: (row: Row<ExampleConfig>) => ReactNode;
	hasActions: boolean;
};

export const useGetColumnsConfig = ({
	rowActions,
	hasActions,
}: UseGetColumnsConfigProps): ColumnDef<ExampleConfig>[] => {
	return [
		{
			accessorKey: "id",
			header: "id",
			cell: ({ row }) => (
				<div className="flex items-center gap-x-2">
					<span className="text-xs">{row.original.id}</span>
				</div>
			),
			size: 20,
		},
		{
			accessorKey: "serial_number",
			header: "serial_number",
			cell: ({ row }) => (
				<div className="flex items-center gap-x-2">
					<span className="text-xs">{row.original.serial_number}</span>
				</div>
			),
			size: 15,
			enableSorting: false,
		},
		{
			accessorKey: "title",
			header: "title",
			cell: ({ row }) => (
				<div className="flex items-center gap-x-2">
					<span className="text-xs">{row.original.title}</span>
				</div>
			),
			size: 15,
			enableSorting: false,
		},
	];
};
