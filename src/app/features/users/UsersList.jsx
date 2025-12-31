import { useGetUsersQuery, useDeleteUserMutation } from "../../api/userApi";
import { Button, CircularProgress } from "@mui/material";

export default function UsersList() {
  const { data, isLoading, error } = useGetUsersQuery();
  const [deleteUser] = useDeleteUserMutation();

  if (isLoading) return <CircularProgress />;
  if (error) return <p>Error fetching users</p>;

  return (
    <div>
      <h2>Users</h2>
      {data?.map((user) => (
        <div key={user.id} style={{ marginBottom: "10px" }}>
          {user.name}
          <Button
            variant="outlined"
            color="error"
            onClick={() => deleteUser(user.id)}
            style={{ marginLeft: "10px" }}
          >
            Delete
          </Button>
        </div>
      ))}
    </div>
  );
}
