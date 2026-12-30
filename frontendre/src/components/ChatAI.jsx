import { useForm } from "react-hook-form";
import { Send } from 'lucide-react';
const ChatAI= ()=>{
    const {register,handleSubmit}=useForm();
    const onSubmit= (data)=>{
        console.log(data);
    }
    return(
        <>
        <div className="chat chat-start">
            <div className="chat-bubble">Its over Anakin
            <br/>
            I have the high ground.
            </div>
        </div>
        <div className="chat chat-end">
            <div className="chat-bubble">you underestimate my project</div>
        </div>
        <form onSubmit={handleSubmit(onSubmit)}>
            <input {...register("message", { required: true, minLength: 2 })} className="input input-bordered w-full" />

            <button type="submit"><Send></Send></button>
        </form>

        </>
    )
}
export default ChatAI;