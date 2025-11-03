import { Link } from "react-router-dom";
import { useUsers } from "../hooks/useUsers";

export default function UserList(){
    const {userQuery,deleteUserMutation}=useUsers();
    if(userQuery.isLoading) return <h1>Loading...</h1>
    const users = userQuery.data || [];
    return (
       <div>
      <h2>Users</h2>
      <Link to="/add">Add User</Link>

      {users.length === 0 ? (
        <p>No users found. <Link to="/add">Add one?</Link></p>
      ) : (
        <ul>
          {users.map((user) => (
            <li key={user.id}>
              {user.name} - {user.email}
              <Link to={`/edit/${user.id}`}>Edit</Link>
              <button
                onClick={() =>
                  deleteUserMutation.mutate(user.id!, {
                    onSuccess: () =>
                      console.log("User deleted:", user.id),
                  })
                }
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
    )
}