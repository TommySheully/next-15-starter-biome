import { createLoader, parseAsInteger, parseAsString } from "nuqs/server";

export const paginationSearchParams = {
	pageIndex: parseAsInteger.withDefault(1),
	pageSize: parseAsInteger.withDefault(20),
	search: parseAsString.withDefault(""),
};

export const loadPaginationSearchParams = createLoader(paginationSearchParams);
