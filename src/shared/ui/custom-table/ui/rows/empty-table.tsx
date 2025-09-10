import { TableCell, TableRow } from "@/shared/ui/table";
import { TdHTMLAttributes } from "react";
import { useTranslations } from "next-intl";

type EmptyTableProps = Omit<TdHTMLAttributes<HTMLTableCellElement>, "children">;

export const EmptyTable = (props: EmptyTableProps) => {
	const translationFn = useTranslations();

	return (
		<TableRow className="group">
			<TableCell {...props}>
				{translationFn("common.not_found") ?? "Нет данных"}
			</TableCell>
		</TableRow>
	);
};
