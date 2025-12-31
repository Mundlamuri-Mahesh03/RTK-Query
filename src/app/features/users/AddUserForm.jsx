import { useState } from "react";
import { useAddUserMutation } from "../../api/userApi";
import { Button, TextField } from "@mui/material";

export default function AddUserForm() {
  const [name, setName] = useState("");
  const [addUser] = useAddUserMutation();

  const handleSubmit = async () => {
    if (!name) return alert("Enter name!");
    await addUser({ name });
    setName("");
  };

  return (
    <div>
      <TextField
        label="User Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        size="small"
      />
      <Button
        variant="contained"
        onClick={handleSubmit}
        style={{ marginLeft: "10px" }}
      >
        Add User
      </Button>
    </div>
  );
}
