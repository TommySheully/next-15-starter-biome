"use client";

import { cn } from "@/shared/libs/utils";
import {
	SegmentButton,
	type SegmentButtonProps,
} from "@/shared/ui/segment-button";
import { useCallback, useState } from "react";

export type SegmentGroupProps = Pick<SegmentButtonProps, "size"> & {
	className?: string;
	controlledValue?: string;
	defaultValue?: string;
	options: SegmentItemProps[];
	onSegmentClick?: (value: string) => void;
};

export type SegmentItemProps = {
	key: string;
	link: string;
	label: string;
	className?: string;
	disabled?: boolean;
};

export const SegmentGroup = ({
	className,
	size,
	controlledValue,
	defaultValue,
	options,
	onSegmentClick,
}: SegmentGroupProps) => {
	const [uncontrolledValue, setUncontrolledValue] = useState<
		string | undefined
	>(defaultValue);

	const value = controlledValue ?? uncontrolledValue;

	const changeSegmentHandler = useCallback(
		(newValue: string) => {
			if (!controlledValue) {
				setUncontrolledValue(newValue);
			}
			onSegmentClick?.(newValue);
		},
		[controlledValue, onSegmentClick],
	);

	const columnsNumber = options.length;

	return (
		<div
			className={cn(
				"inline-grid items-center p-[4px] gap-[4px] rounded-[46px] border border-transparence-base-10 bg-background-layer-bottom",
				className,
			)}
			style={{
				gridTemplateColumns: `repeat(${columnsNumber}, minmax(0, 1fr))`,
			}}
		>
			{options.map(({ key, link, ...props }) => {
				const isActive = key === value;
				const onClick = () => {
					changeSegmentHandler(link);
				};

				return (
					<SegmentButton
						key={key}
						onClick={onClick}
						size={size}
						active={isActive}
						{...props}
					/>
				);
			})}
		</div>
	);
};
