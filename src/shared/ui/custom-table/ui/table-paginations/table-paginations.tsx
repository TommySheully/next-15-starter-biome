import { memo, useMemo } from "react";
import { Skeleton } from "@/shared/ui";
import { cn } from "@/shared/libs";
import { ArrowLeft, ArrowRight } from "@/shared/icons";
import {
	getPagesForPagination,
	Pagination,
	PaginationContent,
	PaginationInput,
	PaginationItem,
	PaginationLink,
	Select,
} from "@/shared/ui";

const SELECT_PER_PAGE_CONFIG = {
	options: [
		{ label: "5", value: "5" },
		{ label: "10", value: "10" },
		{ label: "15", value: "15" },
		{ label: "20", value: "20" },
		{ label: "50", value: "50" },
		{ label: "100", value: "100" },
	],
	defaultValue: "10",
};

type TablePaginationProps = {
	totalPage?: number;
	noData?: boolean;
	loading?: boolean;
	title?: string;
	page: number;
	setPage: (page: number) => void;
	perPage: number;
	setPerPage: (perPage: number) => void;
};

export const TablePagination = memo(
	({
		totalPage = 1,
		noData,
		loading,
		title = "Показывать на странице",
		setPage,
		setPerPage,
		page,
		perPage,
	}: TablePaginationProps) => {
		const pagesForPagination = useMemo(() => {
			if (!totalPage) return null;
			return getPagesForPagination({ page, totalPage });
		}, [page, totalPage]);

		const needPagination = !(noData || totalPage <= 1);

		if (loading) return <Skeleton className="h-12 w-[250px]" />;

		const hasNext = (page || 1) && (page || 1) < totalPage;
		const hasPrev = (page || 1) && (page || 1) > 1;

		return (
			<div className="px-4 py-2 w-full justify-between sticky bottom-0 backdrop-blur-xl back border-t border-background-stroke">
				<div className="w-full ">
					<div className="flex items-center justify-between gap-4">
						<div className="flex w-full items-center gap-x-5">
							<span className="flex text-nowrap text-sm text-muted-foreground">
								{title ?? "Показывать на странице:"}
							</span>
							<Select
								triggerClassName="max-w-[80px]"
								selectSize="s"
								onChange={(value) => {
									setPerPage(parseInt(value, 10));
									setPage(1);
								}}
								defaultValue={
									perPage.toString() || SELECT_PER_PAGE_CONFIG.defaultValue
								}
								options={SELECT_PER_PAGE_CONFIG.options}
							/>
						</div>

						{needPagination && (
							<Pagination className="justify-end">
								<PaginationContent>
									<PaginationItem
										onClick={() =>
											setPage(page ? (hasPrev ? page - 1 : page) : 1)
										}
										disabled={page === 1}
									>
										<PaginationLink disabled={page === 1}>
											<ArrowLeft className="text-pure-base" />
										</PaginationLink>
									</PaginationItem>

									{pagesForPagination?.map((item) => (
										<PaginationItem
											key={item}
											className={cn(
												item === page &&
													"bg-primary-600/30 text-primary-600 border-primary-600/30",
											)}
											onClick={() => setPage(item)}
										>
											{item}
										</PaginationItem>
									))}

									{totalPage > 5 && (
										<PaginationInput
											page={page}
											setPage={setPage}
											totalPages={totalPage}
										/>
									)}

									<PaginationItem
										onClick={() =>
											setPage(page ? (hasNext ? page + 1 : page) : 1)
										}
										disabled={page === totalPage}
									>
										<PaginationLink disabled={page === totalPage}>
											<ArrowRight />
										</PaginationLink>
									</PaginationItem>
								</PaginationContent>
							</Pagination>
						)}
					</div>
				</div>
			</div>
		);
	},
);

TablePagination.displayName = "TablePagination";
