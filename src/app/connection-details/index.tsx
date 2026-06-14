import Connected from "./connected";
import Disconnected from "./disconnected";
import { useConnectionData } from "./use-connection-details";

export default function Connection(): React.ReactNode {
	const connection = useConnectionData();

	if (connection) return <Connected {...connection} />;
	return <Disconnected />;
}
