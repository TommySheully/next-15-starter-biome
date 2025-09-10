"use client";

import {
	Children,
	isValidElement,
	type ReactElement,
	type ReactNode,
	useCallback,
	useEffect,
	useMemo,
	useState,
} from "react";
import type { Option } from "./type";

type UseMultiSelectProps = {
	values?: Option[] | null;
	onChange: (value: Option[]) => void;
	options: Option[];
	limitTags?: number;
	multi: boolean;
	defaultIsCollapsed?: boolean;
};

function isString(value: unknown): value is string {
	return typeof value === "string";
}

function isReactElement(
	value: unknown,
): value is ReactElement<{ children: ReactNode }> {
	return isValidElement(value);
}

function extractLabel(label: string | ReactNode): string {
	if (isString(label)) {
		return label;
	} else if (isReactElement(label)) {
		return Children.toArray(label?.props?.children)
			.map((child) => extractLabel(child))
			.join("");
	}
	return "";
}

function findMatches(options: Option[], searchLabel: string): Option[] {
	let matches: Option[] = [];
	const matchedOptions = new Set<string | null>();

	if (!searchLabel) return options;

	for (const option of options) {
		const labelValue = extractLabel(option.label);

		if (labelValue.toLowerCase().includes(searchLabel.toLowerCase())) {
			matchedOptions.add(labelValue);
			matches.push(option);
		}

		if (option.items && !matchedOptions.has(labelValue)) {
			const nestedMatches = findMatches(option.items, searchLabel);
			matches = matches.concat(nestedMatches);
		}
	}

	matchedOptions.clear();
	return matches;
}

export const useMultiSelect = ({
	values = [],
	options,
	limitTags,
	onChange,
	multi,
	defaultIsCollapsed,
}: UseMultiSelectProps) => {
	const [searchedOptions, setSearchedOptions] = useState<Option[]>([]);

	const [limitTagsCount, setLimitTagsCount] = useState<number | undefined>(
		defaultIsCollapsed ? limitTags : undefined,
	);

	const [searchValue, setSearchValue] = useState<string>("");

	useEffect(() => {
		setSearchedOptions(findMatches(options, searchValue));
	}, [searchValue, options]);

	const checkValues = useMemo(() => {
		if (!values) return [];
		return values;
	}, [values]);

	const mapValues = useMemo(() => {
		return new Map(checkValues.map((item) => [item.value, item]));
	}, [checkValues]);

	const handleAddOption = useCallback(
		(option: Option) => {
			const newArray = multi ? [...checkValues, option] : [option];
			onChange(newArray);
		},
		[multi, onChange, checkValues],
	);

	const handleRemoveOption = useCallback(
		(option?: Option) => {
			if (!option) return;

			const newArray = checkValues.filter(
				(item) => item.value !== option.value,
			);
			onChange(newArray);
		},
		[onChange, checkValues],
	);

	const handleRemoveTagsWithLimit = () => {
		if (!limitTagsCount) return null;
		const newArray = checkValues.slice(0, limitTags);
		onChange(newArray);
	};

	const handleClear = useCallback(() => {
		onChange([]);
	}, [onChange]);

	const handleSearchOptions = useCallback((value: string) => {
		setSearchValue(value);
	}, []);

	return {
		selectedValues: mapValues,
		handleAddOption,
		handleRemoveOption,
		handleSearchOptions,
		optionsWithSearch: searchedOptions,
		selectedOptions: checkValues,
		limitTagsCount,
		setLimitTagsCount,
		handleRemoveTagsWithLimit,
		searchValue,
		handleClear,
	};
};

export type UseMultiSelectReturnType = ReturnType<typeof useMultiSelect>;
