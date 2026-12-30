import {useWriteContract} from "wagmi";
import { sepolia } from "wagmi/chains";
import { CONTRACT_ADDRESS , ABI} from "./contract.ts";
import {parseEther} from "viem"


function TipForm () {
    const  {mutate} = useWriteContract();


    const handleSubmitEth =(event:React.SubmitEvent<HTMLFormElement>) =>{
        event.preventDefault();
        const formData = new FormData(event.currentTarget);

        const value = formData.get("amount") as string;
        const message = formData.get("message") as string;

        const rawValue:bigint =  BigInt(value);

        console.log("tipform is working ")

        mutate({
            abi:ABI,
            address : CONTRACT_ADDRESS,
            functionName:"tip",
            args:[message],
            value: parseEther(rawValue),
            chainId : sepolia.id
        })         
    }

    return(
        <>
        <div>
            <form className="form-data" onSubmit={handleSubmitEth}>
                <input step="any" name= "amount" type="number" placeholder="Send Eth..." required min={0}/>
                <input name = "message" type="text" placeholder= "Message..." required/>
                <button type="submit">Submit</button>
            </form>
        </div>
        </>
    )

}

export default TipForm;