import { ReactNode } from "react";

export function isTrigger(
	props: Object,
): props is { trigger: (isActive: boolean) => ReactNode } {
	return "trigger" in props;
}

export function isReactElementWithOnClick(
	element: React.ReactElement<
		unknown,
		string | React.JSXElementConstructor<any>
	>,
): element is React.ReactElement<
	{ onClick?: () => void },
	string | React.JSXElementConstructor<any>
> {
	if (typeof element.props !== "object" || element.props === null) {
		return false;
	}

	return "onClick" in element.props;
}
