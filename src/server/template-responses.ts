export const BAD_REQUEST_RESPONSE = new Response("Bad request", {
	status: 400,
});

export const INTERNAL_SERVER_ERROR_RESPONSE = new Response(
	"Internal server error",
	{
		status: 500,
	},
);

export const SUCCESS_RESPONSE = (
	body: string,
	contentType: string,
): Response => {
	return new Response(body, { headers: { "Content-Type": contentType } });
};
