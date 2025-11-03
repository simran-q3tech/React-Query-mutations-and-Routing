import { User } from "../types/user";

export const getUsers= async (): Promise<User[]> =>{
    console.log("API Request for user!");
    const response=await fetch("https://jsonplaceholder.typicode.com/users");
    return response.json();
}

export const addUser = async (user: User): Promise<User> => {
    console.log("Sending POST request:", user);
  const res = await fetch("https://jsonplaceholder.typicode.com/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });
  const data=res.json();
   console.log("Response from server:", data);
  return data;
};

export const updateUser= async(id:number,user: User):Promise<User>=>{
    console.log("update request: ", id);
    const response=await fetch(`https://jsonplaceholder.typicode.com/users/${id}`,{
        method:"PUT",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify(user),
    });
    return response.json();
}

export const deleteUser= async (id:number): Promise<void>=>{
    console.log("Delete request: ", id);
    await fetch(`https://jsonplaceholder.typicode.com/users/${id}`,{
        method:"DELETE",
    })
}