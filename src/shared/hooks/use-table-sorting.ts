import { parseAsString, parseAsStringEnum, useQueryState } from "nuqs";

import { isFunction } from "@/shared/guards";

import type { SortingState } from "@tanstack/react-table";

type Sorting = "ASC" | "DESC";

type UseSortingOptions<T> = {
	sortingDirectionDefault?: Sorting;
	sortingFieldDefault?: keyof T;
};
export function useTableSorting<T>(options?: UseSortingOptions<T>) {
	const { sortingDirectionDefault = "ASC", sortingFieldDefault = "id" } =
		options || {};

	const [sortingField, setSortingFiled] = useQueryState(
		"sortBy",
		parseAsString.withDefault(sortingFieldDefault as string),
	);

	const [sortingDirection, setSortingDirection] = useQueryState(
		"sortDir",
		parseAsStringEnum<Sorting>(["ASC", "DESC"]).withDefault(
			sortingDirectionDefault,
		),
	);

	const handleUpdate = (
		newState: SortingState | ((old: SortingState) => SortingState),
	) => {
		const updatedState = isFunction(newState) ? newState([]) : newState;

		setSortingDirection((val) => (val === "ASC" ? "DESC" : "ASC"));
		setSortingFiled(updatedState?.[0]?.id);
	};

	return {
		sorting: [{ id: sortingField, desc: sortingDirection === "DESC" }],
		onSortingChange: handleUpdate,
		order: sortingDirection,
		field: (sortingField as keyof T) ?? (sortingFieldDefault as keyof T),
	};
}
