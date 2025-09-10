import type { ReactNode } from "react";

type ModalWindowBodyProps = {
	children: ReactNode;
};

export const PopoverComponentBody = ({ children }: ModalWindowBodyProps) => {
	return (
		<div className="px-[30px] border-b border-transparence-base-7 overflow-y-auto border-t py-6">
			{children}
		</div>
	);
};
