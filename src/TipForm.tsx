import {useWriteContract} from "wagmi";
import {ABI} from "./contract.ts";
import { sepolia } from "wagmi/chains";
import { CONTRACT_ADDRESS } from "./contract.ts";


function TipForm () {
    const  {mutate} = useWriteContract();


    const handleSubmitEth =(event:React.SubmitEvent<HTMLFormElement>) =>{
        event.preventDefault();
        const formData = new FormData(event?.currentTarget);

        const value = formData.get("amount") as string;
        const message = formData.get("message") as string;

        mutate({
            abi:ABI,
            address : CONTRACT_ADDRESS,
            functionName:"tip",
            args:[message],
            value: (value),
            chainId : sepolia.id
        })         
    }

    return(
        <>
        <div>
            <form className="form-data" onSubmit={handleSubmitEth}>
                <input name= "amount" type="number" placeholder="Send Eth..." />
                <input name = "message" type="text" placeholder= "Message..." />
                <button type="submit">Submit</button>
            </form>
        </div>
        </>
    )

}

export default TipForm;