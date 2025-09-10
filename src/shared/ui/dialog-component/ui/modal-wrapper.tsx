import React from "react";

import type { ReactNode } from "react";

export const ModalWrapper = ({
	children,
}: {
	children: ({ disabled }: { disabled?: boolean }) => ReactNode;
}) => {
	return (
		<div className="flex flex-col h-full">{children({ disabled: false })}</div>
	);
};
