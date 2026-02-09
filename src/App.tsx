import { useEffect, useState } from "react";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";
import { getUsers, createUser, updateUser, deleteUser } from "./api/userApi";
import type { User } from "./types/User";

export default function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const loadUsers = async () => {
    const data = await getUsers();
    setUsers(data);
  };

  useEffect(() => { loadUsers(); }, []);

  // Create or Update
  const handleSubmit = async (user: User) => {
    if (selectedUser) {
      await updateUser(selectedUser.id!, user);
    } else {
      await createUser(user);
    }
    setSelectedUser(null); // clear selection after submit
    loadUsers();
  };

  const handleDelete = async (id: number) => {
    await deleteUser(id);
    loadUsers();
  };

  const handleEdit = (user: User) => {
    setSelectedUser(user);
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      
      <UserForm onSubmit={handleSubmit} selectedUser={selectedUser} />
      <UserList users={users} onDelete={handleDelete} onEdit={handleEdit} />
    </div>
  );
}
