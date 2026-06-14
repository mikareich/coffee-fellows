import type { ConnectionData } from "../../server/api";
import formatDuration from "../../utils/format-date";

async function changeMacAddress(): Promise<void> {
	try {
		const response = await fetch("/api/change-mac-address");
		if (!response.ok) throw new Error("Could not assign new mac address");
	} catch (e) {
		console.error(e);
	}
}

export default function Connected({
	userId,
	macAddress,
	loggedInDuration,
	expiresInDuration,
}: ConnectionData): React.ReactNode {
	return (
		<div className="w-full p-4 rounded border border-gray-200 gap-4 grid grid-cols-2 grid-rows-[auto_1fr] bg-gray-50">
			<div className="flex items-center gap-2 col-span-2">
				<div className="size-3 rounded-full bg-emerald-500 ring-3 ring-emerald-200" />

				<span className="text-sm uppercase font-medium text-gray-500">
					Connected
				</span>
			</div>

			<dl>
				<dt className="text-xs uppercase font-medium text-gray-500">
					Connected As
				</dt>

				<dd>{userId}</dd>
			</dl>

			<dl>
				<dt className="text-xs uppercase font-medium text-gray-500">
					Current MAC Address
				</dt>

				<dd className="truncate">{macAddress}</dd>
			</dl>

			<dl>
				<dt className="text-xs uppercase font-medium text-gray-500">
					Logged in Since
				</dt>

				<dd>{formatDuration(-loggedInDuration)}</dd>
			</dl>

			<dl>
				<dt className="text-xs uppercase font-medium text-gray-500">
					Connection expiry
				</dt>

				<dd>{formatDuration(expiresInDuration)}</dd>
			</dl>

			<button
				type="button"
				className="rounded w-fit cursor-pointer px-3 py-2 flex items-center text-sm uppercase font-medium bg-blue-500 text-white focus:bg-blue-400 hover:bg-blue-400 transition outline-0 ring-blue-200 focus:ring-2"
				onClick={changeMacAddress}
			>
				Change Mac Address
			</button>
		</div>
	);
}
