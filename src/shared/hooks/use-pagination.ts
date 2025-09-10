"use client";

import type { OnChangeFn, PaginationState } from "@tanstack/react-table";
import { useQueryStates } from "nuqs";
import { paginationSearchParams } from "@/shared/libs/search-params";

export function usePagination(params?: { search?: boolean }) {
	/** @todo if search is provided, do not save the state, but is this useful maybe just change the key?*/
	const { search = true } = params ?? {};

	const [pagination, setPagination] = useQueryStates(paginationSearchParams, {
		history: "replace",
	});

	const handlePagination: OnChangeFn<PaginationState> = (updater) => {
		const updated =
			typeof updater === "function" ? updater(pagination) : pagination;
		setPagination(updated);
	};

	return {
		...pagination,
		handlePagination,
	};
}
