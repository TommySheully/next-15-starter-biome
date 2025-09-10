import Link from "next/link";

export default function Home() {
	return (
		<div className="min-h-screen p-8 bg-white dark:bg-gray-900">
			<div className="max-w-4xl mx-auto space-y-8">
				<div className="text-center mb-8">
					<h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">
						Тестирование шрифтов Tailwind CSS v4
					</h1>
					<nav className="flex gap-4 justify-center">
						<Link
							href="/components-demo"
							className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
						>
							Демо компонентов
						</Link>
						<Link
							href="/table"
							className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
						>
							Таблица
						</Link>
					</nav>
				</div>

				{/* Основные шрифты */}
				<section className="space-y-6">
					<h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
						Основные шрифты
					</h2>

					<div className="grid gap-6 md:grid-cols-2">
						<div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
							<h3 className="text-lg font-medium mb-3 text-gray-700 dark:text-gray-300">
								Inter Sans (font-sans)
							</h3>
							<div className="font-sans space-y-2">
								<p className="text-sm">Это основной шрифт для интерфейса</p>
								<p className="text-base">Обычный текст с хорошей читаемостью</p>
								<p className="text-lg font-medium">
									Средний размер с полужирным начертанием
								</p>
								<p className="text-xl font-semibold">Большой заголовок</p>
							</div>
						</div>

						<div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
							<h3 className="text-lg font-medium mb-3 text-gray-700 dark:text-gray-300">
								Georgia Serif (font-serif)
							</h3>
							<div className="font-serif space-y-2">
								<p className="text-sm">Это шрифт с засечками для заголовков</p>
								<p className="text-base">
									Классический вид для важного контента
								</p>
								<p className="text-lg font-medium">Элегантный и читаемый</p>
								<p className="text-xl font-semibold">
									Величественный заголовок
								</p>
							</div>
						</div>

						<div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
							<h3 className="text-lg font-medium mb-3 text-gray-700 dark:text-gray-300">
								JetBrains Mono (font-mono)
							</h3>
							<div className="font-mono space-y-2">
								<p className="text-sm">Это моноширинный шрифт для кода</p>
								<p className="text-base">const example = "Hello World";</p>
								<p className="text-sm bg-gray-100 dark:bg-gray-800 p-2 rounded">
									function test() {`{`} return true; {`}`}
								</p>
							</div>
						</div>

						<div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
							<h3 className="text-lg font-medium mb-3 text-gray-700 dark:text-gray-300">
								Inter Display (font-display)
							</h3>
							<div className="font-display space-y-2">
								<p className="text-sm">Это шрифт для заголовков и акцентов</p>
								<p className="text-base">Оптимизирован для больших размеров</p>
								<p className="text-lg font-medium">Идеален для hero-секций</p>
								<p className="text-xl font-semibold">Впечатляющий заголовок</p>
							</div>
						</div>
					</div>
				</section>

				{/* Типографические классы */}
				<section className="space-y-6">
					<h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
						Типографические классы
					</h2>

					<div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
						<div className="space-y-4">
							<div className="bold-6xl text-primary-600">
								Bold 6xl - Самый большой
							</div>
							<div className="bold-4xl text-primary-500">
								Bold 4xl - Очень большой
							</div>
							<div className="bold-2xl text-gray-800 dark:text-gray-200">
								Bold 2xl - Большой заголовок
							</div>
							<div className="semibold-xl text-gray-700 dark:text-gray-300">
								Semibold xl - Подзаголовок
							</div>
							<div className="medium-base text-gray-600 dark:text-gray-400">
								Medium base - Основной текст
							</div>
							<div className="regular-m text-gray-500 dark:text-gray-500">
								Regular m - Мелкий текст
							</div>
							<div className="uppercase-semibold-base text-secondary-600">
								UPPERCASE SEMIBOLD BASE
							</div>
						</div>
					</div>
				</section>

				{/* Комбинирование с цветами */}
				<section className="space-y-6">
					<h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
						Комбинирование с цветами
					</h2>

					<div className="grid gap-4 md:grid-cols-2">
						<div className="p-6 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
							<h3 className="bold-xl text-primary-700 dark:text-primary-300 mb-3">
								Primary цвета
							</h3>
							<p className="semibold-lg text-primary-600 dark:text-primary-400">
								Semibold с primary цветом
							</p>
							<p className="medium-base text-primary-500 dark:text-primary-500">
								Medium с более светлым оттенком
							</p>
						</div>

						<div className="p-6 bg-secondary-50 dark:bg-secondary-900/20 rounded-lg">
							<h3 className="bold-xl text-secondary-700 dark:text-secondary-300 mb-3">
								Secondary цвета
							</h3>
							<p className="semibold-lg text-secondary-600 dark:text-secondary-400">
								Semibold с secondary цветом
							</p>
							<p className="medium-base text-secondary-500 dark:text-secondary-500">
								Medium с более светлым оттенком
							</p>
						</div>
					</div>
				</section>

				{/* Проверка весов шрифтов */}
				<section className="space-y-6">
					<h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
						Проверка весов шрифтов Inter
					</h2>

					<div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
						<div className="font-sans space-y-3">
							<p className="text-lg font-light">Light (300) - Тонкий шрифт</p>
							<p className="text-lg font-normal">
								Normal (400) - Обычный шрифт
							</p>
							<p className="text-lg font-medium">
								Medium (500) - Средний шрифт
							</p>
							<p className="text-lg font-semibold">
								Semibold (600) - Полужирный шрифт
							</p>
							<p className="text-lg font-bold">Bold (700) - Жирный шрифт</p>
						</div>
					</div>
				</section>

				{/* Transparency Colors */}
				<section className="space-y-6">
					<h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
						Transparency Colors
					</h2>

					<div className="grid gap-6 md:grid-cols-2">
						<div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
							<h3 className="text-lg font-medium mb-4 text-gray-700 dark:text-gray-300">
								Base Transparency
							</h3>
							<div className="space-y-3">
								<div className="p-3 bg-transparence-base-3 rounded">
									bg-transparence-base-3
								</div>
								<div className="p-3 bg-transparence-base-10 rounded">
									bg-transparence-base-10
								</div>
								<div className="p-3 bg-transparence-base-20 rounded">
									bg-transparence-base-20
								</div>
								<div className="p-3 bg-transparence-base-30 rounded">
									bg-transparence-base-30
								</div>
							</div>
						</div>

						<div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
							<h3 className="text-lg font-medium mb-4 text-gray-700 dark:text-gray-300">
								Primary Transparency
							</h3>
							<div className="space-y-3">
								<div className="p-3 bg-transparence-primary-5 rounded">
									bg-transparence-primary-5
								</div>
								<div className="p-3 bg-transparence-primary-10 rounded">
									bg-transparence-primary-10
								</div>
								<div className="p-3 bg-transparence-primary-20 rounded">
									bg-transparence-primary-20
								</div>
								<div className="p-3 bg-transparence-primary-30 rounded">
									bg-transparence-primary-30
								</div>
							</div>
						</div>

						<div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
							<h3 className="text-lg font-medium mb-4 text-gray-700 dark:text-gray-300">
								Color Transparency
							</h3>
							<div className="space-y-3">
								<div className="p-3 bg-transparence-green-10 rounded">
									bg-transparence-green-10
								</div>
								<div className="p-3 bg-transparence-red-10 rounded">
									bg-transparence-red-10
								</div>
								<div className="p-3 bg-transparence-yellow-10 rounded">
									bg-transparence-yellow-10
								</div>
								<div className="p-3 bg-transparence-blue-10 rounded">
									bg-transparence-blue-10
								</div>
							</div>
						</div>

						<div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
							<h3 className="text-lg font-medium mb-4 text-gray-700 dark:text-gray-300">
								Text Transparency
							</h3>
							<div className="space-y-3">
								<p className="text-transparence-base-60">
									text-transparence-base-60
								</p>
								<p className="text-transparence-primary-20">
									text-transparence-primary-20
								</p>
								<p className="text-transparence-green-30">
									text-transparence-green-30
								</p>
								<p className="text-transparence-red-30">
									text-transparence-red-30
								</p>
							</div>
						</div>
					</div>
				</section>

				{/* Инструкции */}
				<section className="space-y-4 p-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
					<h2 className="text-xl font-semibold text-blue-800 dark:text-blue-300">
						Как проверить:
					</h2>
					<div className="font-sans text-blue-700 dark:text-blue-400 space-y-2">
						<p>1. Откройте DevTools (F12)</p>
						<p>
							2. Проверьте вкладку Network - должны загружаться шрифты Google
							Fonts
						</p>
						<p>3. Во вкладке Elements найдите элементы с классами шрифтов</p>
						<p>4. Убедитесь, что font-family применяется корректно</p>
						<p>5. Переключите темную тему для проверки адаптивности</p>
						<p>
							6. Проверьте Transparency Colors - они должны работать с
							прозрачностью
						</p>
					</div>
				</section>
			</div>
		</div>
	);
}
