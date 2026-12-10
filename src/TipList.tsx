import { useReadContract } from "wagmi";
import {ABI, CONTRACT_ADDRESS} from "./contract.ts"
import { sepolia} from "wagmi/chains";
import { formatEther } from "viem";

function TipList () {


    const data = useReadContract({
        abi : ABI,
        address : CONTRACT_ADDRESS,
        functionName :"getTips",
        chainId : sepolia.id,
    });

    function shortAddress( address:string) {
        return `${address.slice(0, 6)}...${address.slice(-4)}`
    }

    

    if(data.status ==="pending") return <p>Loading ....</p> 
    if(data.status ==="error") return <p>Something went wrong</p> 
    if(data.data?.length === 0) return <p>No tip yet</p>
    return(
        <>
        <div>
            <ul>

            {
                data?.data.map((ele, i)=> (
                    <li key={i}>{ele.message} . {shortAddress(ele.from)} . {formatEther(ele.amount)} .{new Date(Number(ele.timestamp) * 1000).toLocaleString()}</li>
                ))
            }
            </ul>
        </div>
        </>
    )

}

export default TipList;