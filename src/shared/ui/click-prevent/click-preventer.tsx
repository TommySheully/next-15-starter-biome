import type { ReactNode } from "react";

export type ClickPreventProps = {
	children: ReactNode;
	className?: string;
};

export const ClickPrevent = ({ children, className }: ClickPreventProps) => {
	return (
		<div
			onDoubleClick={(event) => {
				event.stopPropagation();
			}}
			onClick={(event) => event.stopPropagation()}
			className={className}
		>
			{children}
		</div>
	);
};
