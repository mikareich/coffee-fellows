export default function Disconnected(): React.ReactNode {
	return (
		<div className="w-full p-4 rounded border border-gray-200 gap-4 grid grid-cols-2 grid-rows-[auto_1fr] bg-gray-50">
			<div className="flex items-center gap-2 col-span-2">
				<div className="size-3 rounded-full bg-red-500 ring-3 ring-red-200" />

				<span className="text-sm uppercase font-medium text-gray-500">
					Disconnected
				</span>
			</div>

			<p className="col-span-2">
				Please connect to the Coffee Fellows Wifi to view stats.
			</p>
		</div>
	);
}
