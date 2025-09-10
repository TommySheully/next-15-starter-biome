"use client";

import type { SortingState } from "@tanstack/react-table";
import { useState } from "react";
import { isFunction } from "@/shared/guards";

type Sorting = "ASC" | "DESC";

type UseSortingOptions<T> = {
	sortingDirectionDefault?: Sorting;
	sortingFieldDefault?: keyof T;
};
export function useTableSorting<T>({
	sortingDirectionDefault,
	sortingFieldDefault,
}: UseSortingOptions<T>) {
	const [sortingField, setSortingFiled] = useState(
		sortingDirectionDefault ?? "",
	);
	const [sortingDirection, setSortingDirection] = useState(
		sortingFieldDefault ?? "",
	);

	const handleUpdate = (
		newState: SortingState | ((old: SortingState) => SortingState),
	) => {
		const updatedState = isFunction(newState) ? newState([]) : newState;

		setSortingDirection((val) => (val === "ASC" ? "DESC" : "ASC"));
		setSortingFiled(updatedState?.[0]?.id ?? "");
	};

	return {
		sorting: [{ id: sortingField, desc: sortingDirection === "DESC" }],
		onSortingChange: handleUpdate,
		order: sortingDirection,
		field: (sortingField as keyof T) ?? (sortingFieldDefault as keyof T),
	};
}
