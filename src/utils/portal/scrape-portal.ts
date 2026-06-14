import {
	deserializeDataSize,
	deserializeDuration,
	extractContentFromDOM,
	parseDOMFromHTML,
} from "./deserializer";
import { PORTAL_URL } from "./url";

const FETCH_TIMEOUT = 1000;

export type PortalData = {
	userId: string;
	loggedInDuration: number;
	expiresInDuration: number;
	transmittedDataSize: number;
	receivedDataSize: number;
};

const USER_ID_SELECTOR =
	"#contentTable > tbody > tr:nth-child(2) > td:nth-child(2)";

const LOGGED_IN_DURATION_SELECTOR =
	"#contentTable > tbody > tr:nth-child(3) > td:nth-child(2)";

const EXPIRES_IN_DURATION_SELECTOR =
	"#contentTable > tbody > tr:nth-child(4) > td:nth-child(2)";

const TRANSMITTED_DATA_SIZE_SELECTOR =
	"#contentTable > tbody > tr:nth-child(5) > td:nth-child(2)";

const RECEIVED_DATA_SIZE_SELECTOR =
	"#contentTable > tbody > tr:nth-child(6) > td:nth-child(2)";

/** scrapes and parses portal details */
export async function scrapePortalData(
	url = PORTAL_URL,
): Promise<PortalData | null> {
	try {
		const portalResponse = await fetch(url.href, {
			signal: AbortSignal.timeout(FETCH_TIMEOUT),
		});
		const portalHTML = await portalResponse.text();

		const document = parseDOMFromHTML(portalHTML);
		if (!document) throw new Error("Could not prepare DOM");

		const portalData: Record<string, unknown> = {};

		portalData.userId = extractContentFromDOM(document, USER_ID_SELECTOR);

		portalData.loggedInDuration = extractContentFromDOM(
			document,
			LOGGED_IN_DURATION_SELECTOR,
			deserializeDuration,
		);

		portalData.expiresInDuration = extractContentFromDOM(
			document,
			EXPIRES_IN_DURATION_SELECTOR,
			deserializeDuration,
		);

		portalData.transmittedDataSize = extractContentFromDOM(
			document,
			TRANSMITTED_DATA_SIZE_SELECTOR,
			deserializeDataSize,
		);

		portalData.receivedDataSize = extractContentFromDOM(
			document,
			RECEIVED_DATA_SIZE_SELECTOR,
			deserializeDataSize,
		);

		if (Object.values(portalData).some((v) => v === null)) {
			throw new Error("Couldnt fetch all connection details!");
		}

		return portalData as PortalData;
	} catch (e) {
		console.error(e);
	}

	return null;
}
