import { RowRenderSelectArgs } from "@/shared/ui/select/select";
import { Option } from "@/shared/types";
import React from "react";
import { AutoSizer, List } from "react-virtualized";

type VirtualizedOptionsListProps = {
	options: Option[];
	rowRenderer: (props: RowRenderSelectArgs) => React.ReactNode;
};

export const VirtualizedOptionsList = ({
	options,
	rowRenderer,
}: VirtualizedOptionsListProps) => {
	return (
		<div
			className={
				"h-[var(--radix-select-content-available-height)] overflow-hidden"
			}
		>
			<AutoSizer>
				{({ width, height }) => (
					<List
						width={width}
						height={height}
						rowCount={options.length}
						rowHeight={40}
						rowRenderer={({ index, style }) => {
							const option = options[index];

							if (!option) return null;

							return rowRenderer({
								key: `${option.value}`,
								index,
								style: {
									...style,
									// padding: '2px 8px',
									width: "100%",
								},
								option,
							});
						}}
						style={{
							outline: "none",
						}}
					/>
				)}
			</AutoSizer>
		</div>
	);
};
