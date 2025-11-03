import { useState } from "react";
import { useUsers } from "../hooks/useUsers";
import { useNavigate } from "react-router-dom";

export default function(){
    const [name,setName]=useState("");
    const [email,setEmail]=useState("");
    const {addUserMutation}=useUsers();
    const navigate=useNavigate();

    const handleAdd = () => {
        console.log("Add button clicked");
    addUserMutation.mutate(
      { name, email },
      { onSuccess: (res) => {navigate("/")
        console.log("User added:", res);}
       }
    );
  }
  return (
    <div>
        <h2>Add User</h2>
        <input type="text" placeholder="name" onChange={(e)=>setName(e.target.value)}/>
        <input type="email" placeholder="email" onChange={(e)=>setEmail(e.target.value)}/>
        <button onClick={handleAdd}>Add</button>
    </div>
  )
}