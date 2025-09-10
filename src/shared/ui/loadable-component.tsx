import type { ReactNode } from "react";

type LoadableComponentProps = {
	render: ReactNode;
	skeleton: ReactNode;
	isLoading: boolean;
};
export const LoadableComponent = ({
	render,
	skeleton,
	isLoading,
}: LoadableComponentProps) => {
	if (isLoading) return skeleton;
	return render;
};
