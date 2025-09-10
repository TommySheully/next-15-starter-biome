export const getPagesForPagination = ({
	page,
	totalPage,
}: {
	page: number;
	totalPage: number;
}) => {
	const maxVisiblePages = 5;
	const pages = Array.from({ length: totalPage }, (_, index) => index + 1);

	if (totalPage <= maxVisiblePages) {
		return pages;
	}

	let startIndex: number;
	let endIndex: number;

	if (page <= 3) {
		// If the current page is at the start
		startIndex = 0;
		endIndex = maxVisiblePages;
	} else if (page >= totalPage - 2) {
		// If the current page is at the end
		startIndex = totalPage - maxVisiblePages;
		endIndex = totalPage;
	} else {
		// If the current page is somewhere in the middle
		startIndex = page - 3;
		endIndex = page + 2;
	}

	return pages.slice(startIndex, endIndex);
};
