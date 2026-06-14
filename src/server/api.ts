import { changeMacAddress } from "../utils/network/mac-address";
import { getWifiData, type WifiData } from "../utils/network/wifi";
import {
	type PortalData,
	scrapePortalData,
} from "../utils/portal/scrape-portal";
import {
	BAD_REQUEST_RESPONSE,
	INTERNAL_SERVER_ERROR_RESPONSE,
	SUCCESS_RESPONSE,
} from "./template-responses";

export type ConnectionData = WifiData & PortalData;

async function handleConnectionRequest(): Promise<Response> {
	const connectionData = await getWifiData();
	const portalData = await scrapePortalData();
	const timestamp = Date.now();

	if (!connectionData || !portalData) {
		throw new Error("Could not gather WIFI connection or portal data");
	}

	return SUCCESS_RESPONSE(
		JSON.stringify({ ...portalData, ...connectionData, timestamp }),
		"text/json",
	);
}

async function handlePortalRequest(): Promise<Response> {
	const portalData = await scrapePortalData();
	const timestamp = Date.now();

	if (!portalData) throw new Error("Could not scrape portal data!");

	return SUCCESS_RESPONSE(
		JSON.stringify({ ...portalData, timestamp }),
		"text/json",
	);
}

async function handleWifiRequest(): Promise<Response> {
	const connectionData = await getWifiData();
	const timestamp = Date.now();

	if (!connectionData) {
		throw new Error("Could not gather WIFI connection data");
	}

	return SUCCESS_RESPONSE(
		JSON.stringify({ ...connectionData, timestamp }),
		"text/json",
	);
}

async function handleMacAdressRequest(): Promise<Response> {
	const connectionData = await changeMacAddress();
	const timestamp = Date.now();

	if (!connectionData) throw new Error("Could not change mac address");

	return SUCCESS_RESPONSE(
		JSON.stringify({ ...connectionData, timestamp }),
		"text/json",
	);
}

export async function apiHandler(request: Request): Promise<Response> {
	const url = new URL(request.url);

	try {
		switch (url.pathname) {
			case "/api/connection-data": {
				return handleConnectionRequest();
			}

			case "/api/portal-data": {
				return handlePortalRequest();
			}

			case "/api/wifi-data": {
				return handleWifiRequest();
			}

			case "/api/change-mac-address": {
				return handleMacAdressRequest();
			}

			default:
				return BAD_REQUEST_RESPONSE;
		}
	} catch (e) {
		console.error(e);
		return INTERNAL_SERVER_ERROR_RESPONSE;
	}
}
