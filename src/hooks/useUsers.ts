import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { User } from "../types/user";
import { addUser, deleteUser, getUsers, updateUser } from "../api/userApi";

export function useUsers(){
    const queryClient=useQueryClient();

    const userQuery=useQuery<User[]>({queryKey:["users"], queryFn:getUsers, staleTime:10000});

    const addUserMutation=useMutation({
        mutationFn: (user:User) => addUser(user),
        onSuccess: ()=>queryClient.invalidateQueries({queryKey:["users"]})
    })

    const updateUserMutation=useMutation({
        mutationFn:({id,user}:{id:number;user:User})=>
            updateUser(id,user),
        onSuccess:()=> queryClient.invalidateQueries({queryKey:["users"]})
    })

    const deleteUserMutation=useMutation({
        mutationFn:(id:number)=> deleteUser(id),
        //no caching on deleting after commenting this piece of code
        //onSuccess: ()=> queryClient.invalidateQueries({queryKey:["users"]})
    })

    return {userQuery,addUserMutation,updateUserMutation,deleteUserMutation};
}