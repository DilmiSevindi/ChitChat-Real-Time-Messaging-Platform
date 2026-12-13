import { useEffect, useState } from "react";
import { useWebSocket } from "./WebSocketProvider";
import { Chat, User, WSResponse } from "./chat";


export function useSingleChat(friendContact:number){

    const {socket, sendMessage} = useWebSocket();
    const [message,setMessage] = useState<Chat[]>([]);
    const [friend,setFriend] = useState<User>();
    
  
    useEffect(()=>{

        if(!socket){
            return;
        }

        sendMessage({type:"get_single_chat",friendContact});

        sendMessage({type:"get_friend_data",friendContact});

        const onMessage = (event:MessageEvent)=>{
            const response:WSResponse = JSON.parse(event.data);
            if(response.type === "single_chat"){
                setMessage(response.payload);
            }

            if(response.type === "friend_data"){
                setFriend(response.payload);
                
            }


            if(response.type === "new_message" && response.payload.to.id === friendContact){
                // console.log(response.payload);
               console.log(response.payload);
                
                setMessage((prev)=>[response.payload, ...prev]);
                
            }
        };

        socket.addEventListener("message",onMessage);

        return()=>{
            socket.removeEventListener("message",onMessage);
        }

    },[socket,friendContact]);

    return {messages:message, friend:friend};

}