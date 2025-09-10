import type { SVGProps } from "react";

type MoonGradientProps = SVGProps<SVGSVGElement> & { key?: string };

export const MoonGradient = ({
	key = crypto.randomUUID(),
	...props
}: MoonGradientProps) => (
	<svg
		{...props}
		xmlns="http://www.w3.org/2000/svg"
		viewBox="0 0 24 24"
		fill={"currentColor"}
		aria-label="Moon Gradient"
		role="img"
	>
		<defs>
			<linearGradient
				id={key + "light-gradient"}
				x1="12.5518"
				y1="1.88232"
				x2="12.5518"
				y2="21.0003"
				gradientUnits="userSpaceOnUse"
			>
				<stop stopColor="#FF695C" />
				<stop offset="1" stopColor="#FF3A29" />
			</linearGradient>

			<linearGradient
				id={key + "dark-gradient"}
				x1="12.5518"
				y1="1.88232"
				x2="12.5518"
				y2="21.0003"
				gradientUnits="userSpaceOnUse"
			>
				<stop stopColor="white" />
				<stop offset="1" stopColor="#EA3323" />
			</linearGradient>

			<mask
				id="moon-gradient-mask"
				maskUnits="userSpaceOnUse"
				x="0"
				y="0"
				width="24"
				height="24"
			>
				<path
					d="M21.8944 13.3338C21.7982 13.2374 21.6775 13.169 21.5454 13.136C21.4133 13.1029 21.2746 13.1065 21.1444 13.1463C19.7143 13.5786 18.1937 13.6149 16.7446 13.2512C15.2956 12.8875 13.9723 12.1375 12.9159 11.081C11.8595 10.0246 11.1094 8.70136 10.7457 7.25229C10.382 5.80323 10.4183 4.28264 10.8506 2.85255C10.8908 2.72224 10.8946 2.58345 10.8617 2.45112C10.8289 2.31879 10.7606 2.19792 10.6642 2.10151C10.5678 2.00509 10.4469 1.93679 10.3146 1.90393C10.1822 1.87108 10.0434 1.87492 9.91313 1.91505C7.93597 2.52071 6.2002 3.73454 4.95282 5.3838C3.86195 6.8321 3.19655 8.5559 3.03138 10.3615C2.8662 12.1671 3.20779 13.9831 4.01776 15.6053C4.82774 17.2274 6.07401 18.5916 7.61656 19.5446C9.15912 20.4975 10.9368 21.0014 12.75 20.9997C14.8653 21.0063 16.9244 20.3186 18.6113 19.0422C20.2605 17.7949 21.4743 16.0591 22.08 14.0819C22.1197 13.9521 22.1233 13.8139 22.0907 13.6822C22.058 13.5504 21.9901 13.43 21.8944 13.3338ZM17.7094 17.8441C16.1208 19.0406 14.1535 19.623 12.1696 19.4841C10.1858 19.3452 8.31882 18.4943 6.91251 17.0881C5.5062 15.6819 4.65517 13.815 4.5161 11.8312C4.37703 9.84729 4.95926 7.87995 6.15563 6.2913C6.93507 5.26198 7.94275 4.42759 9.09938 3.8538C9.03349 4.3162 9.00028 4.78266 9 5.24973C9.00273 7.83476 10.0308 10.3131 11.8587 12.141C13.6866 13.9689 16.165 14.997 18.75 14.9997C19.218 14.9996 19.6854 14.9664 20.1488 14.9004C19.5744 16.0572 18.7394 17.0649 17.7094 17.8441Z"
					fill="white"
				/>
			</mask>
		</defs>

		<g mask="url(#moon-gradient-mask)">
			<rect
				x="0"
				y="0"
				width="24"
				height="24"
				fill={`url(#${key}light-gradient)`}
				className="dark:hidden"
			/>
			<rect
				x="0"
				y="0"
				width="24"
				height="24"
				fill={`url(#${key}dark-gradient)`}
				className="hidden dark:block"
			/>
		</g>
	</svg>
);
