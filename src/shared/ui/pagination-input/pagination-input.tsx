"use client";

import { Input } from "@/shared/ui";
import { cn } from "@/shared/libs";
import { ChangeEvent, useEffect, useState } from "react";
import { useDebouncedCallback } from "@/shared/hooks";

const DEFAULT_FIRST_PAGE = 1;

export type PaginationInputProps = {
	page: number;
	firstPage?: number;
	totalPages: number;
	setPage: (page: number) => void;
	disabled?: boolean;
	debounceDelay?: number;
};

export const PaginationInput = ({
	page,
	firstPage = DEFAULT_FIRST_PAGE,
	totalPages,
	setPage,
	disabled,
	debounceDelay,
}: PaginationInputProps) => {
	const [inputValue, setInputValue] = useState<number | undefined>(
		page ?? firstPage,
	);

	const debounce = useDebouncedCallback(debounceDelay);

	const validatePage = (v: string) => {
		const n = parseInt(v);

		if (isNaN(n)) {
			return;
		}

		if (n < DEFAULT_FIRST_PAGE) {
			return firstPage;
		}

		if (n > totalPages) {
			return totalPages;
		}

		return n;
	};

	useEffect(() => {
		setInputValue(page);
	}, [page]);

	const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
		const value = event.target.value;
		const validatedPage = validatePage(value);
		setInputValue(validatedPage);
		validatedPage && debounce(() => setPage(validatedPage));
	};

	return (
		<>
			<Input
				disabled={disabled}
				min={firstPage}
				max={totalPages}
				type="number"
				value={inputValue || ""}
				onChange={handleChange}
				className={cn(
					"w-[80px] border-transparence-10 bg-transparent rounded-[3px] h-[36px] py-[9px] px-[12px] [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none",
				)}
			/>
			<span className="text-nowrap">/ {totalPages}</span>
		</>
	);
};
