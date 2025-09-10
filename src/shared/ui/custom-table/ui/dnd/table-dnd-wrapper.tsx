import {
	closestCenter,
	DndContext,
	DragEndEvent,
	KeyboardSensor,
	MouseSensor,
	TouchSensor,
	useSensor,
	useSensors,
} from "@dnd-kit/core";
import { restrictToParentElement } from "@dnd-kit/modifiers";
import { ReactNode, useCallback } from "react";
import { arrayMove } from "@dnd-kit/sortable";

export type DragConfig<Record> = {
	ids: string[];
	onChange: (records: Record[]) => void;
};

type TableDndWrapperProps<Record> = {
	config?: DragConfig<Record>;
	records: Record[];
	children: ReactNode;
};

export const TableDndWrapper = <Record,>({
	config,
	records,
	children,
}: TableDndWrapperProps<Record>) => {
	const sensors = useSensors(
		useSensor(MouseSensor, {}),
		useSensor(TouchSensor, {}),
		useSensor(KeyboardSensor, {}),
	);

	const handleDragEnd = useCallback(
		(event: DragEndEvent) => {
			const { active, over } = event;
			if (active && over && active.id !== over.id && config) {
				const oldIndex = config.ids.indexOf(active?.id as string);
				const newIndex = config.ids.indexOf(over?.id as string);
				const newArr = arrayMove(records, oldIndex, newIndex);
				config.onChange(newArr);
			}
		},
		[config, records],
	);

	return (
		<DndContext
			collisionDetection={closestCenter}
			modifiers={[restrictToParentElement]}
			onDragEnd={handleDragEnd}
			sensors={sensors}
		>
			{children}
		</DndContext>
	);
};
