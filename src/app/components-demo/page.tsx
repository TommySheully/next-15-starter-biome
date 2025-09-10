"use client";

import { useState } from "react";
import { Button } from "@/shared/ui/button";
import { FormCheckbox } from "@/shared/ui/form-items/form-checkbox";
import { FormMultiSelect } from "@/shared/ui/form-items/form-multi-select";
import { DialogComponent } from "@/shared/ui/dialog-component";
import { FormInput } from "@/shared/ui/form";
import {
	ThemeSwitcher,
	type Theme,
} from "@/shared/ui/theme-switcher/theme-switcher";
import { MenuButton } from "@/shared/ui/menu-button/menu-button";
import { SheetComponent } from "@/shared/ui/sheet-component/sheet-component";
import { SegmentGroup } from "@/shared/ui/segment-group/segment-group";
import { SearchInput } from "@/shared/ui/search-input/search-input";
import { Tabs } from "@/shared/ui/tabs/tabs";
import { PopoverComponent } from "@/shared/ui/popover-component/popover-component";
import { Select } from "@/shared/ui/select/select";
import { Badge } from "@/shared/ui/badge/badge";
import { Chip } from "@/shared/ui/chip/chip";
import { Skeleton } from "@/shared/ui/skeleton";
import { Sun, Moon, System } from "@/shared/icons";
import type { Option } from "@/shared/ui/multi-select/type";
import { TestForm } from "@/features/test-form";
import { AppLayout } from "@/shared/layouts";

// Моковые данные для мультиселектора
const mockOptions: Option[] = [
	{ value: "react", label: "React" },
	{ value: "vue", label: "Vue.js" },
	{ value: "angular", label: "Angular" },
	{ value: "svelte", label: "Svelte" },
	{ value: "nextjs", label: "Next.js" },
	{ value: "nuxt", label: "Nuxt.js" },
	{ value: "typescript", label: "TypeScript" },
	{ value: "javascript", label: "JavaScript" },
];

const nestedOptions: Option[] = [
	{
		value: "frontend",
		label: "Frontend",
		items: [
			{ value: "react", label: "React" },
			{ value: "vue", label: "Vue.js" },
			{ value: "angular", label: "Angular" },
		],
	},
	{
		value: "backend",
		label: "Backend",
		items: [
			{ value: "nodejs", label: "Node.js" },
			{ value: "python", label: "Python" },
			{ value: "java", label: "Java" },
		],
	},
	{ value: "database", label: "Database" },
	{ value: "devops", label: "DevOps" },
];

export default function ComponentsDemoPage() {
	const [currentTheme, setCurrentTheme] = useState<Theme>("system");
	const [segmentValue, setSegmentValue] = useState("tab1");
	const [searchValue, setSearchValue] = useState("");
	const [tabsValue, setTabsValue] = useState("tab1");
	const [selectValue, setSelectValue] = useState("");

	return (
		<AppLayout>
			<div className="container mx-auto p-6 max-w-4xl">
				<h1 className="text-3xl font-bold mb-8">Демо новых компонентов</h1>
				<p className="text-muted-foreground mb-6">
					Этот sidebar демонстрирует функциональность навигации с подменю.
				</p>

				<div className="grid gap-8">
					{/* Форма с компонентами */}
					<section className="p-6">
						<h2 className="text-2xl font-semibold mb-6">
							Форма с новыми компонентами
						</h2>

						<TestForm>
							{({ control }) => (
								<div className="flex flex-col gap-4 p-4">
									<FormInput
										control={control}
										name="textfield"
										label="Textfield"
									/>

									{/* Мультиселектор */}
									<div className="space-y-4">
										<h3 className="text-lg font-medium">Мультиселектор</h3>

										<FormMultiSelect
											control={control}
											name="multiselect"
											label="Выберите технологии"
											placeholder="Начните вводить для поиска..."
											options={mockOptions}
											multi={true}
											limitTags={3}
											required
										/>

										<FormMultiSelect
											control={control}
											name="multiselect"
											label="Вложенные опции"
											placeholder="Выберите категории..."
											options={nestedOptions}
											multi={true}
											size="m"
										/>
									</div>

									{/* Чекбоксы */}
									<div className="space-y-4">
										<h3 className="text-lg font-medium">Чекбоксы</h3>

										<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
											<FormCheckbox
												control={control}
												name="checkbox"
												label="Обычный чекбокс"
												variant="default"
												checkboxSize="m"
											/>

											<FormCheckbox
												control={control}
												name="checkbox"
												label="Скругленный чекбокс"
												variant="rounded"
												checkboxSize="s"
											/>
										</div>
									</div>

									<h2 className="text-2xl font-semibold mb-6">
										Дополнительные примеры
									</h2>

									<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
										{/* Виртуализированный мультиселектор */}
										<div>
											<h3 className="text-lg font-medium mb-3">
												Виртуализированный список
											</h3>
											<FormMultiSelect
												control={control}
												name="multiselect"
												label="Большой список (виртуализация)"
												options={Array.from({ length: 100 }, (_, i) => ({
													value: `option-${i}`,
													label: `Опция ${i + 1}`,
												}))}
												multi={true}
												isVirtualized={true}
												limitTags={2}
											/>
										</div>

										{/* Мультиселектор с поиском */}
										<div>
											<h3 className="text-lg font-medium mb-3">С поиском</h3>
											<FormMultiSelect
												control={control}
												name="multiselect"
												label="С поиском по опциям"
												options={mockOptions}
												multi={true}
												placeholder="Введите для поиска..."
											/>
										</div>
									</div>

									<Button type="submit" className="w-full">
										Отправить форму
									</Button>
								</div>
							)}
						</TestForm>
					</section>

					{/* Демо модального окна */}
					<section className="p-6">
						<h2 className="text-2xl font-semibold mb-6">Модальное окно</h2>

						<div className="space-y-4">
							<DialogComponent
								trigger={({ onOpen }) => (
									<Button onClick={onOpen} variant="default">
										Открыть модальное окно
									</Button>
								)}
								header={
									<h3 className="text-xl font-semibold">
										Заголовок модального окна
									</h3>
								}
								footer={({ onClose }) => (
									<div className="flex gap-2">
										<Button variant="default" onClick={onClose}>
											Отмена
										</Button>
										<Button>Подтвердить</Button>
									</div>
								)}
							>
								{() => (
									<div className="space-y-4">
										<p className="text-gray-600">
											Это содержимое модального окна. Здесь можно разместить
											любые компоненты.
										</p>
									</div>
								)}
							</DialogComponent>
						</div>
					</section>

					{/* Демо ThemeSwitcher */}
					<section className="p-6">
						<h2 className="text-2xl font-semibold mb-6">Переключатель темы</h2>

						<div className="space-y-6">
							<div>
								<h3 className="text-lg font-medium mb-3">
									Вертикальная ориентация
								</h3>
								<ThemeSwitcher
									value={currentTheme}
									onClick={setCurrentTheme}
									orientation="vertical"
									size="l"
								/>
							</div>

							<div>
								<h3 className="text-lg font-medium mb-3">
									Горизонтальная ориентация
								</h3>
								<ThemeSwitcher
									value={currentTheme}
									onClick={setCurrentTheme}
									orientation="horizontal"
									size="m"
								/>
							</div>

							<div>
								<h3 className="text-lg font-medium mb-3">Разные размеры</h3>
								<div className="flex gap-4 items-center">
									<div className="flex flex-col items-center gap-2">
										<span className="text-sm text-gray-600">Маленький</span>
										<ThemeSwitcher
											value={currentTheme}
											onClick={setCurrentTheme}
											size="s"
										/>
									</div>
									<div className="flex flex-col items-center gap-2">
										<span className="text-sm text-gray-600">Средний</span>
										<ThemeSwitcher
											value={currentTheme}
											onClick={setCurrentTheme}
											size="m"
										/>
									</div>
									<div className="flex flex-col items-center gap-2">
										<span className="text-sm text-gray-600">Большой</span>
										<ThemeSwitcher
											value={currentTheme}
											onClick={setCurrentTheme}
											size="l"
										/>
									</div>
								</div>
							</div>

							<div className="p-4 bg-gray-50 rounded-lg">
								<p className="text-sm text-gray-600 mb-2">Текущая тема:</p>
								<p className="font-medium capitalize">{currentTheme}</p>
							</div>
						</div>
					</section>

					{/* Демо MenuButton */}
					<section className="p-6">
						<h2 className="text-2xl font-semibold mb-6">Кнопки меню</h2>

						<div className="space-y-6">
							<div>
								<h3 className="text-lg font-medium mb-3">Разные размеры</h3>
								<div className="flex gap-4 items-center">
									<div className="flex flex-col items-center gap-2">
										<span className="text-sm text-gray-600">Маленькая</span>
										<MenuButton size="s" variant="default" activeIcon={<Sun />}>
											<Sun />
										</MenuButton>
									</div>
									<div className="flex flex-col items-center gap-2">
										<span className="text-sm text-gray-600">Средняя</span>
										<MenuButton
											size="m"
											variant="default"
											activeIcon={<Moon />}
										>
											<Moon />
										</MenuButton>
									</div>
									<div className="flex flex-col items-center gap-2">
										<span className="text-sm text-gray-600">Большая</span>
										<MenuButton
											size="l"
											variant="default"
											activeIcon={<System />}
										>
											<System />
										</MenuButton>
									</div>
								</div>
							</div>

							<div>
								<h3 className="text-lg font-medium mb-3">Состояния</h3>
								<div className="flex gap-4 items-center">
									<div className="flex flex-col items-center gap-2">
										<span className="text-sm text-gray-600">Обычная</span>
										<MenuButton variant="default" activeIcon={<Sun />}>
											<Sun />
										</MenuButton>
									</div>
									<div className="flex flex-col items-center gap-2">
										<span className="text-sm text-gray-600">Активная</span>
										<MenuButton variant="active" activeIcon={<Sun />}>
											<Sun />
										</MenuButton>
									</div>
									<div className="flex flex-col items-center gap-2">
										<span className="text-sm text-gray-600">Отключенная</span>
										<MenuButton disabled activeIcon={<Sun />}>
											<Sun />
										</MenuButton>
									</div>
								</div>
							</div>
						</div>
					</section>

					{/* Демо SheetComponent */}
					<section className="p-6">
						<h2 className="text-2xl font-semibold mb-6">Боковая панель</h2>

						<div className="space-y-4">
							<TestForm>
								{({ control }) => (
									<SheetComponent
										trigger={({ onOpen }) => (
											<Button onClick={onOpen} variant="default">
												Открыть боковую панель
											</Button>
										)}
										header={
											<h3 className="text-xl font-semibold">
												Заголовок боковой панели
											</h3>
										}
										footer={({ onClose }) => (
											<div className="flex gap-2">
												<Button variant="default" onClick={onClose}>
													Отмена
												</Button>
												<Button>Подтвердить</Button>
											</div>
										)}
									>
										{() => (
											<div className="space-y-4">
												<p className="text-gray-600">
													Это содержимое боковой панели. Здесь можно разместить
													любые компоненты.
												</p>
												<FormInput
													control={control}
													name="textfield"
													label="Поле ввода в панели"
												/>
											</div>
										)}
									</SheetComponent>
								)}
							</TestForm>
						</div>
					</section>

					{/* Демо SegmentGroup */}
					<section className="p-6">
						<h2 className="text-2xl font-semibold mb-6">
							Сегментированный контрол
						</h2>

						<div className="space-y-6">
							<div>
								<h3 className="text-lg font-medium mb-3">Разные размеры</h3>
								<div className="flex flex-col gap-4">
									<div className="flex flex-col gap-2">
										<span className="text-sm text-gray-600">Маленький</span>
										<SegmentGroup
											size="s"
											options={[
												{ key: "tab1", link: "tab1", label: "Вкладка 1" },
												{ key: "tab2", link: "tab2", label: "Вкладка 2" },
												{ key: "tab3", link: "tab3", label: "Вкладка 3" },
											]}
											onSegmentClick={setSegmentValue}
										/>
									</div>
									<div className="flex flex-col gap-2">
										<span className="text-sm text-gray-600">Средний</span>
										<SegmentGroup
											size="l"
											options={[
												{ key: "tab1", link: "tab1", label: "Вкладка 1" },
												{ key: "tab2", link: "tab2", label: "Вкладка 2" },
												{ key: "tab3", link: "tab3", label: "Вкладка 3" },
											]}
											onSegmentClick={setSegmentValue}
										/>
									</div>
									<div className="flex flex-col gap-2">
										<span className="text-sm text-gray-600">Большой</span>
										<SegmentGroup
											size="l"
											options={[
												{ key: "tab1", link: "tab1", label: "Вкладка 1" },
												{ key: "tab2", link: "tab2", label: "Вкладка 2" },
												{ key: "tab3", link: "tab3", label: "Вкладка 3" },
											]}
											onSegmentClick={setSegmentValue}
										/>
									</div>
								</div>
							</div>

							<div className="p-4 bg-gray-50 rounded-lg">
								<p className="text-sm text-gray-600 mb-2">Выбранная вкладка:</p>
								<p className="font-medium">{segmentValue}</p>
							</div>
						</div>
					</section>

					{/* Демо SearchInput */}
					<section className="p-6">
						<h2 className="text-2xl font-semibold mb-6">Поле поиска</h2>

						<div className="space-y-6">
							<div>
								<h3 className="text-lg font-medium mb-3">Разные размеры</h3>
								<div className="flex flex-col gap-4">
									<div className="flex flex-col gap-2">
										<span className="text-sm text-gray-600">Маленький</span>
										<SearchInput
											inputSize="s"
											placeholder="Поиск..."
											value={searchValue}
											onChange={(e) => setSearchValue(e.target.value)}
										/>
									</div>
									<div className="flex flex-col gap-2">
										<span className="text-sm text-gray-600">Средний</span>
										<SearchInput
											inputSize="m"
											placeholder="Поиск..."
											value={searchValue}
											onChange={(e) => setSearchValue(e.target.value)}
										/>
									</div>
									<div className="flex flex-col gap-2">
										<span className="text-sm text-gray-600">Большой</span>
										<SearchInput
											inputSize="l"
											placeholder="Поиск..."
											value={searchValue}
											onChange={(e) => setSearchValue(e.target.value)}
										/>
									</div>
								</div>
							</div>

							<div>
								<h3 className="text-lg font-medium mb-3">Только поле ввода</h3>
								<SearchInput
									onlyInput
									placeholder="Поиск без кнопки..."
									value={searchValue}
									onChange={(e) => setSearchValue(e.target.value)}
								/>
							</div>

							<div className="p-4 bg-gray-50 rounded-lg">
								<p className="text-sm text-gray-600 mb-2">Значение поиска:</p>
								<p className="font-medium">{searchValue || "Пусто"}</p>
							</div>
						</div>
					</section>

					{/* Демо Tabs */}
					<section className="p-6">
						<h2 className="text-2xl font-semibold mb-6">Вкладки</h2>

						<div className="space-y-6">
							<div>
								<h3 className="text-lg font-medium mb-3">Разные размеры</h3>
								<div className="flex flex-col gap-6">
									<div className="flex flex-col gap-2">
										<span className="text-sm text-gray-600">Маленький</span>
										<Tabs
											size="s"
											items={[
												{
													value: "tab1",
													label: "Вкладка 1",
													content: () => (
														<div className="p-4">
															<p>
																Содержимое первой вкладки (маленький размер)
															</p>
														</div>
													),
												},
												{
													value: "tab2",
													label: "Вкладка 2",
													content: () => (
														<div className="p-4">
															<p>
																Содержимое второй вкладки (маленький размер)
															</p>
														</div>
													),
												},
												{
													value: "tab3",
													label: "Вкладка 3",
													content: () => (
														<div className="p-4">
															<p>
																Содержимое третьей вкладки (маленький размер)
															</p>
														</div>
													),
												},
											]}
											onTabClick={setTabsValue}
										/>
									</div>
									<div className="flex flex-col gap-2">
										<span className="text-sm text-gray-600">Средний</span>
										<Tabs
											size="l"
											items={[
												{
													value: "tab1",
													label: "Вкладка 1",
													content: () => (
														<div className="p-4">
															<p>Содержимое первой вкладки (средний размер)</p>
														</div>
													),
												},
												{
													value: "tab2",
													label: "Вкладка 2",
													content: () => (
														<div className="p-4">
															<p>Содержимое второй вкладки (средний размер)</p>
														</div>
													),
												},
												{
													value: "tab3",
													label: "Вкладка 3",
													content: () => (
														<div className="p-4">
															<p>Содержимое третьей вкладки (средний размер)</p>
														</div>
													),
												},
											]}
											onTabClick={setTabsValue}
										/>
									</div>
									<div className="flex flex-col gap-2">
										<span className="text-sm text-gray-600">Большой</span>
										<Tabs
											size="l"
											items={[
												{
													value: "tab1",
													label: "Вкладка 1",
													content: () => (
														<div className="p-4">
															<p>Содержимое первой вкладки (большой размер)</p>
														</div>
													),
												},
												{
													value: "tab2",
													label: "Вкладка 2",
													content: () => (
														<div className="p-4">
															<p>Содержимое второй вкладки (большой размер)</p>
														</div>
													),
												},
												{
													value: "tab3",
													label: "Вкладка 3",
													content: () => (
														<div className="p-4">
															<p>Содержимое третьей вкладки (большой размер)</p>
														</div>
													),
												},
											]}
											onTabClick={setTabsValue}
										/>
									</div>
								</div>
							</div>

							<div className="p-4 bg-gray-50 rounded-lg">
								<p className="text-sm text-gray-600 mb-2">Активная вкладка:</p>
								<p className="font-medium">{tabsValue}</p>
							</div>
						</div>
					</section>

					{/* Демо PopoverComponent */}
					<section className="p-6">
						<h2 className="text-2xl font-semibold mb-6">Всплывающее окно</h2>

						<div className="space-y-4">
							<PopoverComponent
								trigger={
									<Button variant="default">Открыть всплывающее окно</Button>
								}
							>
								{({ closeModal }) => (
									<div className="p-4 space-y-3">
										<h3 className="font-semibold">
											Содержимое всплывающего окна
										</h3>
										<p className="text-sm text-gray-600">
											Это содержимое всплывающего окна с различными элементами.
										</p>
										<div className="flex gap-2">
											<Button size="s" onClick={closeModal}>
												Закрыть
											</Button>
											<Button size="s" variant="default">
												Действие
											</Button>
										</div>
									</div>
								)}
							</PopoverComponent>
						</div>
					</section>

					{/* Демо Select */}
					<section className="p-6">
						<h2 className="text-2xl font-semibold mb-6">Выпадающий список</h2>

						<div className="space-y-6">
							<div>
								<h3 className="text-lg font-medium mb-3">Разные размеры</h3>
								<div className="flex flex-col gap-4">
									<div className="flex flex-col gap-2">
										<span className="text-sm text-gray-600">Маленький</span>
										<Select
											selectSize="s"
											options={mockOptions}
											placeholder="Выберите опцию..."
											onChange={setSelectValue}
										/>
									</div>
									<div className="flex flex-col gap-2">
										<span className="text-sm text-gray-600">Средний</span>
										<Select
											selectSize="m"
											options={mockOptions}
											placeholder="Выберите опцию..."
											onChange={setSelectValue}
										/>
									</div>
									<div className="flex flex-col gap-2">
										<span className="text-sm text-gray-600">Большой</span>
										<Select
											selectSize="l"
											options={mockOptions}
											placeholder="Выберите опцию..."
											onChange={setSelectValue}
										/>
									</div>
								</div>
							</div>

							<div className="p-4 bg-gray-50 rounded-lg">
								<p className="text-sm text-gray-600 mb-2">
									Выбранное значение:
								</p>
								<p className="font-medium">
									{selectValue || "Ничего не выбрано"}
								</p>
							</div>
						</div>
					</section>

					{/* Демо Badge */}
					<section className="p-6">
						<h2 className="text-2xl font-semibold mb-6">Значки</h2>

						<div className="space-y-6">
							<div>
								<h3 className="text-lg font-medium mb-3">Разные варианты</h3>
								<div className="flex flex-wrap gap-4">
									<Badge color="info">Информация</Badge>
									<Badge color="secondary">Вторичный</Badge>
									<Badge color="error">Ошибка</Badge>
									<Badge color="success">Успех</Badge>
								</div>
							</div>

							<div>
								<h3 className="text-lg font-medium mb-3">
									Дополнительные варианты
								</h3>
								<div className="flex flex-wrap gap-4 items-center">
									<Badge color="info">Счетчик</Badge>
									<Badge color="error">Новое</Badge>
									<Badge color="success">Активно</Badge>
									<Badge color="secondary">Неактивно</Badge>
								</div>
							</div>
						</div>
					</section>

					{/* Демо Chip */}
					<section className="p-6">
						<h2 className="text-2xl font-semibold mb-6">Чипы</h2>

						<div className="space-y-6">
							<div>
								<h3 className="text-lg font-medium mb-3">Разные варианты</h3>
								<div className="flex flex-wrap gap-4">
									<Chip renderLabel="По умолчанию" />
									<Chip renderLabel="Вторичный" />
									<Chip renderLabel="Контур" />
									<Chip renderLabel="Призрак" />
								</div>
							</div>

							<div>
								<h3 className="text-lg font-medium mb-3">С иконками</h3>
								<div className="flex flex-wrap gap-4">
									<Chip
										renderLabel="С солнцем"
										renderIcon={({ className }) => (
											<Sun className={className} />
										)}
									/>
									<Chip
										renderLabel="С луной"
										renderIcon={({ className }) => (
											<Moon className={className} />
										)}
									/>
									<Chip
										renderLabel="С системой"
										renderIcon={({ className }) => (
											<System className={className} />
										)}
									/>
								</div>
							</div>

							<div>
								<h3 className="text-lg font-medium mb-3">Интерактивные</h3>
								<div className="flex flex-wrap gap-4">
									<Chip
										renderLabel="Кликабельный"
										onClick={() => alert("Клик!")}
									/>
									<Chip renderLabel="Отключенный" disabled />
								</div>
							</div>
						</div>
					</section>

					{/* Демо Skeleton */}
					<section className="p-6">
						<h2 className="text-2xl font-semibold mb-6">Скелетоны</h2>

						<div className="space-y-6">
							<div>
								<h3 className="text-lg font-medium mb-3">Разные формы</h3>
								<div className="space-y-4">
									<div className="space-y-2">
										<Skeleton className="h-4 w-[250px]" />
										<Skeleton className="h-4 w-[200px]" />
										<Skeleton className="h-4 w-[150px]" />
									</div>
									<Skeleton className="h-[125px] w-[250px] rounded-xl" />
									<div className="flex items-center space-x-4">
										<Skeleton className="h-12 w-12 rounded-full" />
										<div className="space-y-2">
											<Skeleton className="h-4 w-[250px]" />
											<Skeleton className="h-4 w-[200px]" />
										</div>
									</div>
								</div>
							</div>

							<div>
								<h3 className="text-lg font-medium mb-3">Анимация загрузки</h3>
								<div className="space-y-4">
									<div className="flex items-center space-x-4">
										<Skeleton className="h-12 w-12 rounded-full" />
										<div className="space-y-2">
											<Skeleton className="h-4 w-[250px]" />
											<Skeleton className="h-4 w-[200px]" />
										</div>
									</div>
									<Skeleton className="h-8 w-[100px]" />
									<Skeleton className="h-32 w-full rounded-lg" />
								</div>
							</div>
						</div>
					</section>
				</div>
			</div>
		</AppLayout>
	);
}
