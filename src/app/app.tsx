import Connection from "./connection-details";

export default function App(): React.ReactNode {
	return (
		<html lang="de">
			<head>
				<title>Coffee Fellows -- Connect Me</title>
				<link href="/bundle.css" rel="stylesheet" />
				<meta charSet="utf-8" />
			</head>

			<body className="container mx-auto pt-10 space-y-10 text-gray-700">
				<Connection />
			</body>
		</html>
	);
}
