import type { User } from "../types/User";

type Props = {
  users: User[];
  onDelete: (id: number) => void;
  onEdit: (user: User) => void;
};

export default function UserList({ users, onDelete, onEdit }: Props) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full mt-4 bg-white shadow rounded">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2">First</th>
            <th className="p-2">Last</th>
            <th className="p-2">Phone</th>
            <th className="p-2">Email</th>
            <th className="p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id} className="border-t">
              <td className="p-2">{u.firstName}</td>
              <td className="p-2">{u.lastName}</td>
              <td className="p-2">{u.phone}</td>
              <td className="p-2">{u.email}</td>
              <td className="p-2 space-x-2">
                <button
                  onClick={() => onEdit(u)}
                  className="bg-blue-500 text-white px-2 py-1"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(u.id!)}
                  className="bg-red-500 text-white px-2 py-1"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
