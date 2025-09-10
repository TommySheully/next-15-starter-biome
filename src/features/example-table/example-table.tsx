"use client";

import { useFormatter, useTranslations } from "next-intl";
import { type ReactNode } from "react";

// import {
// usePagination,
// useSafeTranslations,
// useTableSorting,
// } from "@/shared/hooks";

import { useGetColumnsConfig } from "./model";

import type { Row } from "@tanstack/react-table";
import { CustomTable, Spinner } from "@/shared/ui";
import { mockData } from "./mock-data";

type ExampleConfig = {
	id: string;
	title: string;
	serial_number: string;
};

type ExampleTableProps = Readonly<{
	defaultValues?: ExampleConfig[];
	rowActions?: (row: Row<ExampleConfig>) => ReactNode;
	hasActions: boolean;
}>;

export const ExampleTable = ({
	defaultValues,
	rowActions,
	hasActions,
}: ExampleTableProps) => {
	const t = useTranslations();
	// const pagination = usePagination()
	const formatter = useFormatter();

	// const { field, order, ...sorting } = useTableSorting<DnsConfig>({
	//   sortingFieldDefault: 'created_at',
	//   sortingDirectionDefault: 'DESC',
	// })

	// const { data, isLoading } = useGetApiSlDnsConfigsQuery({
	//   sortBy: field.toString(),
	//   sortDirection: order,
	//   page: pagination.pageIndex,
	//   perPage: pagination.pageSize,
	// })

	const columns = useGetColumnsConfig({
		formatter,
		rowActions,
		hasActions,
	});

	// if (isLoading) return <Spinner />

	return (
		<CustomTable
			// {...sorting}
			// pagination={{
			//   ...pagination,
			//   totalPages: 10,
			//   paginationTitle: t('common.table.show_on_page'),
			// }}
			columnsConfig={columns}
			rowId="id"
			rows={mockData}
			isFetching={false}
		/>
	);
};
