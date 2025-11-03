import { useNavigate, useParams } from "react-router-dom";
import { useUsers } from "../hooks/useUsers";
import { useEffect, useState } from "react";

export default function(){
    const {id}=useParams();
    const navigate=useNavigate();
    const{userQuery,updateUserMutation}=useUsers();
    const user=userQuery.data?.find((u)=>u.id===Number(id));
    const [name, setName] = useState("");
    const [email, setEmail] = useState('');

    useEffect(()=>{
        if(user){
            setName(user.name)
            setEmail(user.email)
        }
    },[user])

    const handleUpdate=()=>{
        console.log("Update clicked for", id);
        updateUserMutation.mutate(
            {id: Number (id),user:{name,email}},
            {onSuccess:(res)=>{navigate("/")
                console.log("User updated:", res);
            }}
        )
    }

    if(!user) return <p> Loading User....</p>

    return(
        <div>
            <h1>Edit User</h1>
            <input type="text" value={name} onChange={(e)=>setName(e.target.value)} />
            <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} />
            <button onClick={handleUpdate}>Update</button>
        </div>
    )
}