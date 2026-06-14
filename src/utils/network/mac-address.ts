import macAddresses from "./addresses.json" with { type: "json" };
import { getWifiData } from "./wifi";

export const MAC_ADDRESSES = new Set(macAddresses);

export type MacAddressChange = {
	macAddress: string;
};

const CHANGE_MAC_ADDRESS_COMMAND = async (
	macAddresses: string,
): Promise<void> => {
	await Bun.$`${{
		raw: `sudo networksetup -setairportpower en0 off`,
	}}`;

	await Bun.$`${{
		raw: `sudo networksetup -setairportpower en0 on`,
	}}`;

	await Bun.$`${{
		raw: `sudo ifconfig en0 ether ${macAddresses}`,
	}}`;

	await Bun.$`${{
		raw: `sudo networksetup -detectnewhardware`,
	}}`;
};

export async function changeMacAddress(): Promise<MacAddressChange | null> {
	try {
		const wifiData = await getWifiData();
		if (!wifiData) {
			throw new Error("Could not gather WIFI connection data");
		}

		const newMacAddress = MAC_ADDRESSES.values()
			.drop(Math.floor(Math.random() * (MAC_ADDRESSES.size - 1)))
			.next().value;

		if (!newMacAddress) throw new Error("Could not get a new mac address");

		await CHANGE_MAC_ADDRESS_COMMAND(newMacAddress);

		MAC_ADDRESSES.delete(newMacAddress);
		return { macAddress: newMacAddress };
	} catch (e) {
		console.error(e);
	}

	return null;
}
