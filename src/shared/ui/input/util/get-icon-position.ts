export const getIconPosition = (
	clearable: boolean,
	icon: boolean,
	leftIcon: boolean,
) => {
	if (clearable || (icon && leftIcon)) return "all";
	if (leftIcon) return "left";
	if (clearable || icon) return "right";
	return "none";
};
