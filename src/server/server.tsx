import reactDomServer from "react-dom/server";
import App from "../app/app";
import { apiHandler } from "./api";
import { bundleSourceCode } from "./bundle";
import { INTERNAL_SERVER_ERROR_RESPONSE } from "./template-responses";

const DEFAULT_PORT = 3000;

const bundle = await bundleSourceCode();

const options: Bun.Serve.Options<null> = {
	port: DEFAULT_PORT,
	routes: {
		"/bundle.js": async () => {
			return new Response(bundle.js, {
				headers: { "Content-Type": "application/javascript" },
			});
		},
		"/bundle.css": async () => {
			return new Response(bundle.css, {
				headers: { "Content-Type": "text/css" },
			});
		},
		"/api/*": apiHandler,
		"/*": async () => {
			try {
				const stream = await reactDomServer.renderToReadableStream(<App />, {
					bootstrapScripts: ["/bundle.js"],
				});

				return new Response(stream);
			} catch (e) {
				console.error(e);
				return INTERNAL_SERVER_ERROR_RESPONSE;
			}
		},
	},
};

let server: Bun.Server<null> | null = null;

export function startServer(port = DEFAULT_PORT): void {
	console.log(`Serving under https://localhost:${port}`);

	options.port = port;
	server = Bun.serve(options);
}

export async function stopServer(): Promise<void> {
	await server?.stop();
}
