export function ColorExample() {
	return (
		<div className="p-8 space-y-4">
			<h2 className="text-2xl font-bold text-pure-black dark:text-pure-white">
				Примеры использования кастомных цветов
			</h2>

			{/* Primary Colors */}
			<div className="space-y-2">
				<h3 className="text-lg font-semibold">Primary Colors</h3>
				<div className="flex gap-2">
					<div className="w-16 h-16 bg-primary-400 rounded"></div>
					<div className="w-16 h-16 bg-primary-500 rounded"></div>
					<div className="w-16 h-16 bg-primary-600 rounded"></div>
					<div className="w-16 h-16 bg-primary-700 rounded"></div>
					<div className="w-16 h-16 bg-primary-800 rounded"></div>
				</div>
			</div>

			{/* Secondary Colors */}
			<div className="space-y-2">
				<h3 className="text-lg font-semibold">Secondary Colors</h3>
				<div className="flex gap-2">
					<div className="w-16 h-16 bg-secondary-400 rounded"></div>
					<div className="w-16 h-16 bg-secondary-500 rounded"></div>
					<div className="w-16 h-16 bg-secondary-600 rounded"></div>
					<div className="w-16 h-16 bg-secondary-700 rounded"></div>
					<div className="w-16 h-16 bg-secondary-800 rounded"></div>
				</div>
			</div>

			{/* Pure Colors */}
			<div className="space-y-2">
				<h3 className="text-lg font-semibold">Pure Colors</h3>
				<div className="flex gap-2">
					<div className="w-16 h-16 bg-pure-red rounded"></div>
					<div className="w-16 h-16 bg-pure-green rounded"></div>
					<div className="w-16 h-16 bg-pure-yellow rounded"></div>
					<div className="w-16 h-16 bg-pure-blue rounded"></div>
				</div>
			</div>

			{/* Background Colors */}
			<div className="space-y-2">
				<h3 className="text-lg font-semibold">Background Colors</h3>
				<div className="flex gap-2">
					<div className="w-16 h-16 bg-background-layer rounded border"></div>
					<div className="w-16 h-16 bg-background-stroke rounded"></div>
					<div className="w-16 h-16 bg-background-line rounded"></div>
					<div className="w-16 h-16 bg-background-modal rounded"></div>
				</div>
			</div>

			{/* Transparency Colors */}
			<div className="space-y-2">
				<h3 className="text-lg font-semibold">Transparency Colors</h3>
				<div className="flex gap-2">
					<div className="w-16 h-16 bg-transparence-primary-10 rounded"></div>
					<div className="w-16 h-16 bg-transparence-primary-20 rounded"></div>
					<div className="w-16 h-16 bg-transparence-primary-30 rounded"></div>
					<div className="w-16 h-16 bg-transparence-green-20 rounded"></div>
					<div className="w-16 h-16 bg-transparence-red-20 rounded"></div>
				</div>
			</div>

			{/* Gradient Animation Example */}
			<div className="space-y-2">
				<h3 className="text-lg font-semibold">Gradient Animation</h3>
				<div className="w-full h-16 bg-gradient-to-r from-primary-400 via-primary-500 to-primary-600 rounded animate-gradient-move"></div>
			</div>
		</div>
	);
}
