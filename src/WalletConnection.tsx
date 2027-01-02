
import { useDisconnect, useConnection, useConnect, useConnectors } from "wagmi";
import { shortAddress } from "./utils.ts"
function WalletConnection() {

    const disconnect = useDisconnect();
    const connect = useConnect();
    const connection = useConnection();
    const connectors = useConnectors();

    const toggleConnection = () => {

        if (!connection.isConnected) {
            connect.mutate({ connector: connectors[1] })
        } else {
            disconnect.mutate();
        }
    }


    if (!connection.isConnected) {

        return (
            <div>
                {connectors.map((connector) => (
                    <button
                        key={connector.uid}
                        onClick={() => connect.mutate({ connector })}
                        disabled={connect.isPending}
                    >
                        Connect {connector.name}
                    </button>
                ))}
            </div>
        );
    }

    return (
        <div>
            <p>Address: {shortAddress(connection.address)}</p>
            <button onClick={() => disconnect.mutate()}>Disconnect</button>
        </div>
    );
}

export default WalletConnection;