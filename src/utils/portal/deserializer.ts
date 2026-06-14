import { DOMParser, type HTMLDocument } from "@b-fuze/deno-dom";
import bytes from "bytes";

export function deserializeDataSize(serialized: string): number | null {
	try {
		const cleanString = serialized.replace(/(ytes?|its?)/gi, "");
		return bytes(cleanString);
	} catch (e) {
		console.error(e);
		return null;
	}
}

export function deserializeDuration(serialized: string): number | null {
	try {
		const matches = serialized.toLowerCase().match(/\d+[hms]/g);
		if (!matches) throw new Error(`Invalid duration: ${serialized}`);

		return matches.reduce(
			(total, m) =>
				total +
				parseInt(m, 10) * ({ h: 3600000, m: 60000, s: 1000 }[m.slice(-1)] || 0),
			0,
		);
	} catch (e) {
		console.error(e);
		return null;
	}
}

type Transformer<R> = (content: string) => R;

/** extract and transforms text content of element with given selector */
export function extractContentFromDOM<
	T extends Transformer<unknown> | undefined = undefined,
	R = T extends Transformer<infer R> ? R : string,
>(document: HTMLDocument, selector: string, transformer?: T): R | null {
	const content = document.querySelector(selector)?.textContent;
	if (!content) return null;

	if (transformer) return transformer(content) as R;
	return content as R;
}

/** parses source HTML to DOM document */
export function parseDOMFromHTML(source: string): HTMLDocument | null {
	try {
		const domParser = new DOMParser();
		const document = domParser.parseFromString(source, "text/html");

		return document;
	} catch (e) {
		console.error(e);
	}
	return null;
}
