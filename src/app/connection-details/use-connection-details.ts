import React from "react";
import type { ConnectionData } from "../../server/api";

// connection data stream
// perform continous linear regression
// snd fetch interval populating history

const FETCH_INTERVAL = 1000;

/** fetches connection and portal data from api */
async function fetchConnectionData(): Promise<ConnectionData | null> {
	try {
		const connectionDataResponse = await fetch("/api/connection-data");
		const connectionData: ConnectionData | undefined =
			await connectionDataResponse.json();
		if (!connectionData) {
			throw new Error("Could not fetch connection data from api");
		}

		return connectionData;
	} catch (e) {
		console.error(e);
		return null;
	}
}

export function useConnectionData(): ConnectionData | null {
	const fetchConnection = React.useEffectEvent(async () => {
		if (status === "fetching") return;

		setStatus("fetching");

		const connectionData = await fetchConnectionData();
		if (connectionData) connectionHistoryRef.current.push(connectionData);
		setConnectionData(connectionData);

		setStatus("idle");
	});

	const [connectionData, setConnectionData] =
		React.useState<ConnectionData | null>(null);
	const [status, setStatus] = React.useState<"fetching" | "idle">("idle");
	const intervalRef = React.useRef<NodeJS.Timeout | null>(null);
	const connectionHistoryRef = React.useRef<ConnectionData[]>([]);

	React.useEffect(() => {
		if (intervalRef.current) return;

		const interval = setInterval(fetchConnection, FETCH_INTERVAL);
		intervalRef.current = interval;

		return (): void => {
			clearInterval(interval);
			intervalRef.current = null;
		};
	}, []);

	return connectionData;
}
