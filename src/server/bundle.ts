import { resolve } from "node:path";
import tailwind from "bun-plugin-tailwind";

const ENTRY_PATH = resolve(
	import.meta.path,
	"..",
	"..",
	"app",
	"bootstrap.tsx",
);

let jsBuild = "";
let cssBuild = "";

export async function bundleSourceCode(): Promise<{ css: string; js: string }> {
	if (jsBuild || cssBuild) return { css: cssBuild, js: jsBuild };

	const buildResult = await Bun.build({
		entrypoints: [ENTRY_PATH],
		plugins: [tailwind],
		target: "browser",
		minify: true,
	});

	if (!buildResult.success) throw new Error("Build was not successfull");

	for await (const chunk of buildResult.outputs) {
		const content = await chunk.text();

		if (chunk.type.startsWith("text/css")) cssBuild += content;
		else if (chunk.type.startsWith("text/javascript")) jsBuild += content;
	}

	return { css: cssBuild, js: jsBuild };
}
