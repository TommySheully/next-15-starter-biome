import type { HTMLAttributes, ReactElement, SVGProps, JSX } from "react";

export type SubMenuItem = {
	/**
	 * Ссылка, на которую будет выполнен переход при выборе подпункта.
	 * @type {string}
	 */
	link: string;
	label: string;
	icon?: (d: SVGProps<SVGSVGElement>) => JSX.Element;
};

/**
 * Представляет пункт меню с кастомным триггером.
 */
export type MenuItemWithTrigger = {
	/**
	 * Уникальный ключ для идентификации пункта меню, используется для определения активной кнопки
	 * @type {string}
	 */
	key: string;

	/**
	 * Функция, которая возвращает React-элемент для отображения пункта меню.
	 * Принимает параметр `isActive`, указывающий, активен ли пункт меню.
	 * Если передеются так же items, то onClick прокидывать не нужно
	 * @param {boolean} isActive - Флаг активности пункта меню.
	 * @returns {ReactElement} - React-элемент для отображения.
	 */
	trigger: (isActive: boolean) => ReactElement;

	/**
	 * Определяет, должен ли пункт быть скрыт.
	 * Если `true`, пункт не будет отображаться.
	 * @type {boolean | undefined}
	 */
	hidden?: boolean;

	/**
	 * Массив вложенных подпунктов меню.
	 * Если передеются items, то onClick в trigger прокидывать не нужно
	 * @type {SubMenuItem[] | undefined}
	 */
	items?: SubMenuItem[];
};

export type MenuItemWithLink = {
	/**
	 * Уникальный ключ для идентификации пункта меню, используется для определения активной кнопки
	 * @type {string}
	 */
	key: string;

	/**
	 * Ссылка, на которую будет выполнен переход при нажатии на пункт меню.
	 * @type {string}
	 */
	link: string;

	/**
	 * Иконка, которая отображается, когда пункт меню активен.
	 * @type {ReactElement<SVGSVGElement>}
	 */
	activeIcon: ReactElement<SVGSVGElement>;

	/**
	 * Иконка, которая отображается по умолчанию (когда пункт меню неактивен).
	 * @type {ReactElement<SVGSVGElement>}
	 */
	defaultIcon: ReactElement<SVGSVGElement>;

	/**
	 * Определяет, должен ли пункт быть скрыт вне зависимости от внутренней логики
	 * Если `true`, пункт не будет отображаться.
	 * @type {boolean | undefined}
	 */
	hidden?: boolean;

	/**
	 * Массив вложенных подпунктов меню.
	 * @type {SubMenuItem[] | undefined}
	 */
	items?: SubMenuItem[];
};

/**
 * Конфигурация пунктов меню.
 * Может быть либо `MenuItemWithTrigger`, либо `MenuItemWithLink`.
 */
export type MenuItemConfig = MenuItemWithTrigger | MenuItemWithLink;

/**
 * Свойства компонента MainMenu.
 */
export interface MainMenuProps extends HTMLAttributes<HTMLDivElement> {
	/**
	 * Конфигурация пунктов меню.
	 * Каждый элемент массива представляет собой либо MenuItemWithTrigger, либо MenuItemWithLink.
	 * @type {MenuItemConfig[]}
	 */
	config: MenuItemConfig[];

	/**
	 * Текущий путь (URL) приложения.
	 * Используется для определения активного пункта меню.
	 * Например: "/dashboard".
	 * @type {string}
	 */
	pathname: string;

	/**
	 * Функция для обработки навигации.
	 * Вызывается при выборе пункта меню или подменю.
	 * Принимает путь (URL) в качестве аргумента.
	 * @param {string} value - Путь для перехода.
	 * @returns {void}
	 */
	navigate: (value: string) => void;
	size?: "s" | "m" | "l";
}
