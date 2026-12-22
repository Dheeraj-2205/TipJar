
import { useDisconnect, useConnection , useConnect, useConnectors } from "wagmi";
import {shortAddress} from "./utils.ts"
function WalletConnection() {
    
    const disconnect = useDisconnect();
    const connect = useConnect();
    const connection = useConnection();
    const connectors = useConnectors();

    const toggleConnection = () => {
        
        if(!connection.isConnected){
            connect.mutate({ connector: connectors[0] })
        }else{
            disconnect.mutate();
        }
    }
    
    return( 
        <>
            <div>
                
                <button onClick={toggleConnection} disabled={connection.isConnecting}>
                    {connection.isConnecting ?  "Connecting.....":connection.isConnected ? "Disconnect" : "Connect Wallet"}
                </button>
                {connection.isConnected === true && 
                <p>Address : {shortAddress(connection?.address)}</p>}
            </div>
        </>
    )
}

export default WalletConnection;