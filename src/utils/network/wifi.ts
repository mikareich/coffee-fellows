export type WifiData = {
	bssid: string;
	ssid: string;
	macAddress: string;
};

const WIFI_DATA_COMMAND =
	"sudo wdutil info | awk '/WIFI/,/BLUETOOTH/ {if ($0 ~ /SSID|BSSID|MAC Address/) print}'";

/** Gathers WIFI connection data */
export async function getWifiData(): Promise<WifiData | null> {
	try {
		const output = await Bun.$`${{ raw: WIFI_DATA_COMMAND }}`.text();

		const regex =
			/MAC Address\s*:\s*([0-9a-f:]{17})\s*(?:\(hw=[0-9a-f:]{17}\))\s*SSID\s*:\s*([^\n\r]+)\s*BSSID\s*:\s*([0-9a-f:]{17})/i;

		const match = output.match(regex);

		if (match?.[1] && match[2] && match[3]) {
			return {
				macAddress: match[1],
				ssid: match[2],
				bssid: match[3],
			};
		}

		throw new Error("Couldnt extract wifi details");
	} catch (e) {
		console.error(e);
	}

	return null;
}
